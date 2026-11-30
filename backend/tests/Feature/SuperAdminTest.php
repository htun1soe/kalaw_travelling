<?php

use App\Models\Housing;
use App\Models\User;
use App\Security\SuperAdmin;
use Illuminate\Foundation\Http\Middleware\PreventRequestForgery;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\Hash;

if (getenv('TEST_DATABASE_URL')) {
    uses(RefreshDatabase::class);
}

beforeEach(function () {
    if (config('database.default') !== 'testing') {
        $this->markTestSkipped('Set TEST_DATABASE_URL to a dedicated test database.');
    }

    config(['app.key' => 'base64:'.base64_encode(random_bytes(32))]);
});

test('local sign-in syncs the environment account with a hashed password', function () {
    app()->instance('env', 'local');
    $this->withoutMiddleware(PreventRequestForgery::class);
    config(['superadmin.username' => 'Owner', 'superadmin.password' => 'Fixture-only password 42']);

    $this->postJson('/api/auth/login', ['username' => 'OWNER', 'password' => 'Fixture-only password 42'])
        ->assertOk()->assertExactJson(['username' => 'owner', 'role' => 'super_admin']);
    $owner = SuperAdmin::query()->where('managed_by_env', true)->firstOrFail();
    expect($owner->username)->toBe('owner')
        ->and(Hash::check('Fixture-only password 42', $owner->password))->toBeTrue();
    $this->postJson('/api/auth/logout')->assertNoContent();

    config(['superadmin.username' => 'renamed-owner', 'superadmin.password' => 'New fixture password 43']);
    $this->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'Fixture-only password 42'])
        ->assertUnauthorized();
    $this->postJson('/api/auth/login', ['username' => 'renamed-owner', 'password' => 'New fixture password 43'])
        ->assertOk();
    expect($owner->fresh()->username)->toBe('renamed-owner')
        ->and(SuperAdmin::query()->count())->toBe(1);
});

test('the environment account is restricted to local development', function () {
    config(['superadmin.username' => 'owner', 'superadmin.password' => 'Fixture-only password 42']);
    $credentials = ['username' => 'owner', 'password' => 'Fixture-only password 42'];
    $this->postJson('/api/auth/login', $credentials)->assertUnauthorized();
    expect(SuperAdmin::query()->count())->toBe(0);

    $account = SuperAdmin::query()->create([
        'username' => 'owner',
        'password' => Hash::make($credentials['password']),
        'managed_by_env' => true,
    ]);
    $this->postJson('/api/auth/login', $credentials)->assertUnauthorized();
    $this->actingAs($account, 'superadmin')->getJson('/api/auth/me')->assertForbidden();
});

test('a regular user is denied super-admin login and access', function () {
    $user = User::factory()->create(['name' => 'regular', 'role' => 'super_admin']);

    $this->get('/api/auth/me')->assertUnauthorized();
    $this->postJson('/api/auth/login', ['username' => 'regular', 'password' => 'password'])
        ->assertUnauthorized();
    $this->assertGuest('superadmin');

    $this->actingAs($user, 'web')->getJson('/api/auth/me')->assertUnauthorized();
});

test('super-admins can sign in, restore a session, and sign out', function () {
    $owner = SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);

    $this->getJson('/api/auth/csrf')->assertOk()->assertJsonStructure(['token']);
    $this->postJson('/api/auth/login', ['username' => 'OWNER', 'password' => 'password'])
        ->assertOk()
        ->assertExactJson(['username' => 'owner', 'role' => 'super_admin']);
    $this->assertAuthenticatedAs($owner, 'superadmin');
    $this->getJson('/api/auth/me')->assertOk()->assertJsonPath('username', $owner->username);

    $this->postJson('/api/auth/logout')->assertNoContent();
    $this->getJson('/api/auth/me')->assertUnauthorized();
});

test('super-admins pass application-wide policies', function () {
    Gate::define('manage-venues', fn () => false);

    $owner = SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);
    $user = User::factory()->create();

    expect($owner->can('manage-venues'))->toBeTrue()
        ->and($user->can('manage-venues'))->toBeFalse();
});

test('repeated super-admin login failures are rate limited', function () {
    $credentials = ['username' => 'unknown', 'password' => 'incorrect'];

    for ($attempt = 0; $attempt < 5; $attempt++) {
        $this->postJson('/api/auth/login', $credentials)->assertUnauthorized();
    }

    $this->postJson('/api/auth/login', $credentials)
        ->assertTooManyRequests()
        ->assertHeader('Retry-After')
        ->assertJsonPath('message', 'Too many login attempts. Please try again shortly.');
});

test('IP limits are configurable and include validation failures', function () {
    config(['superadmin.login.per_ip_per_minute' => 2]);

    $this->postJson('/api/auth/login', [])->assertUnprocessable();
    $this->postJson('/api/auth/login', ['username' => 'missing', 'password' => 'wrong'])
        ->assertUnauthorized();
    $this->postJson('/api/auth/login', ['username' => 'another', 'password' => 'wrong'])
        ->assertTooManyRequests()->assertHeader('Retry-After');
});

test('unknown accounts and incorrect passwords receive the same generic response', function () {
    SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);

    foreach (['owner', 'missing'] as $username) {
        $this->postJson('/api/auth/login', ['username' => $username, 'password' => 'wrong'])
            ->assertUnauthorized()->assertExactJson(['message' => 'Invalid email or password.']);
    }
});

test('account failures across IPs share a case-insensitive cooldown and allow a later successful login', function () {
    $this->freezeTime();
    SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);

    for ($attempt = 1; $attempt <= 5; $attempt++) {
        $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.'.$attempt])
            ->postJson('/api/auth/login', ['username' => $attempt % 2 ? 'OWNER' : 'owner', 'password' => 'wrong'])
            ->assertUnauthorized();
    }

    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.6'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])
        ->assertTooManyRequests()->assertHeader('Retry-After', '60');
    $this->assertGuest('superadmin');

    $this->travel(30)->seconds();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.7'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])
        ->assertTooManyRequests()->assertHeader('Retry-After', '30');

    $this->travel(31)->seconds();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.8'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])
        ->assertOk()->assertJsonPath('username', 'owner');
    $this->getJson('/api/auth/me')->assertOk();
});

test('unknown accounts receive the same cross-IP account cooldown', function () {
    config(['superadmin.login.account_max_failures' => 2]);
    $this->freezeTime();

    foreach (['198.51.100.1', '198.51.100.2'] as $ip) {
        $this->withServerVariables(['REMOTE_ADDR' => $ip])
            ->postJson('/api/auth/login', ['username' => 'missing', 'password' => 'wrong'])
            ->assertUnauthorized();
    }
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.3'])
        ->postJson('/api/auth/login', ['username' => 'MISSING', 'password' => 'wrong'])
        ->assertTooManyRequests()->assertHeader('Retry-After', '60')
        ->assertExactJson(['message' => 'Too many login attempts. Please try again shortly.']);
});

test('successful login clears earlier account failures', function () {
    config(['superadmin.login.account_max_failures' => 2]);
    SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);

    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.1'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'wrong'])->assertUnauthorized();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.2'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])->assertOk();
    $this->postJson('/api/auth/logout')->assertNoContent();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.3'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'wrong'])->assertUnauthorized();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.4'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])->assertOk();
});

test('account failure history expires after its configured window', function () {
    config(['superadmin.login.account_max_failures' => 2, 'superadmin.login.account_window_seconds' => 10]);
    $this->freezeTime();
    SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);

    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.1'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'wrong'])->assertUnauthorized();
    $this->travel(11)->seconds();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.2'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'wrong'])->assertUnauthorized();
    $this->withServerVariables(['REMOTE_ADDR' => '198.51.100.3'])
        ->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])->assertOk();
});

test('concurrent attempts for the same account are throttled until the account lock is released', function () {
    SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);
    $lock = Cache::store(config('cache.limiter'))->lock('super-admin-login:account:'.hash('sha256', 'owner').':lock', 30);
    expect($lock->get())->toBeTrue();

    try {
        $this->postJson('/api/auth/login', ['username' => 'OWNER', 'password' => 'password'])
            ->assertTooManyRequests()->assertHeader('Retry-After', '1');
        $this->assertGuest('superadmin');
    } finally {
        $lock->release();
    }

    $this->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])->assertOk();
});

dataset('private super-admin endpoints', [
    'session' => ['GET', '/api/auth/me'],
    'logout' => ['POST', '/api/auth/logout'],
    'overview' => ['GET', '/api/admin/overview'],
    'create housing' => ['POST', '/api/admin/housing'],
    'update housing' => ['PUT', '/api/admin/housing/{housing}'],
    'delete housing' => ['DELETE', '/api/admin/housing/{housing}'],
]);

test('private admin APIs reject signed-out direct requests', function (string $method, string $uri) {
    $this->json($method, str_replace('{housing}', '1', $uri))->assertUnauthorized();
})->with('private super-admin endpoints');

test('private admin APIs reject regular-user sessions', function (string $method, string $uri) {
    $user = User::factory()->create(['role' => 'super_admin']);
    $this->actingAs($user, 'web')
        ->json($method, str_replace('{housing}', '1', $uri))->assertUnauthorized();
})->with('private super-admin endpoints');

test('private admin APIs enforce admin permission independently of the session guard', function (string $method, string $uri) {
    $user = User::factory()->create(['role' => 'super_admin']);
    $housing = Housing::query()->create(['title' => 'Fixture house', 'area' => 'Fixture area']);
    $this->actingAs($user, 'superadmin')
        ->json($method, str_replace('{housing}', (string) $housing->id, $uri))->assertForbidden();
})->with('private super-admin endpoints');

test('admin file sessions renew on activity, expire after thirty idle minutes, and rotate on logout', function () {
    expect(config('session.lifetime'))->toBe(30);
    $this->withCredentials();
    $directory = sys_get_temp_dir().'/kalaw-admin-session-'.bin2hex(random_bytes(8));
    File::makeDirectory($directory, 0700, true);
    config(['session.driver' => 'file', 'session.files' => $directory, 'session.lottery' => [0, 100]]);
    $freshRequest = function () {
        Auth::forgetGuards();
        app('session')->forgetDrivers();
        app()->forgetInstance('session.store');
    };

    try {
        $freshRequest();
        SuperAdmin::query()->create(['username' => 'owner', 'password' => Hash::make('password')]);
        $this->getJson('/api/auth/csrf')->assertOk();
        $anonymousId = app('session')->getId();
        $anonymousToken = app('session')->token();

        $login = $this->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])->assertOk();
        $sessionId = app('session')->getId();
        $sessionFile = $directory.'/'.$sessionId;
        $cookieName = config('session.cookie');
        $cookie = $login->getCookie($cookieName);
        expect($sessionId)->not->toBe($anonymousId)
            ->and(app('session')->token())->not->toBe($anonymousToken)
            ->and($cookie->isHttpOnly())->toBeTrue()
            ->and($cookie->getExpiresTime() - time())->toBeBetween(1798, 1800)
            ->and(is_file($sessionFile))->toBeTrue();

        touch($sessionFile, time() - 29 * 60);
        clearstatcache(true, $sessionFile);
        $freshRequest();
        $this->withCookie($cookieName, $sessionId)->getJson('/api/auth/me')->assertOk();
        clearstatcache(true, $sessionFile);
        expect(filemtime($sessionFile))->toBeGreaterThanOrEqual(time() - 2);

        touch($sessionFile, time() - 30 * 60 - 1);
        clearstatcache(true, $sessionFile);
        $freshRequest();
        $this->withCookie($cookieName, $sessionId)->getJson('/api/auth/me')->assertUnauthorized();
        $this->getJson('/api/admin/overview')->assertUnauthorized();

        $this->postJson('/api/auth/login', ['username' => 'owner', 'password' => 'password'])->assertOk();
        $signedInId = app('session')->getId();
        $signedInToken = app('session')->token();
        $freshRequest();
        $this->withCookie($cookieName, $signedInId)->postJson('/api/auth/logout')->assertNoContent();
        $signedOutId = app('session')->getId();
        expect($signedOutId)->not->toBe($signedInId)
            ->and(app('session')->token())->not->toBe($signedInToken)
            ->and(is_file($directory.'/'.$signedInId))->toBeFalse();
        $freshRequest();
        $this->withCookie($cookieName, $signedOutId)->getJson('/api/auth/me')->assertUnauthorized();
    } finally {
        File::deleteDirectory($directory);
    }
});
