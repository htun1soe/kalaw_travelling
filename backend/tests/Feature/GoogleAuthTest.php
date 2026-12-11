<?php

use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

if (getenv('TEST_DATABASE_URL')) {
    uses(RefreshDatabase::class);
}

beforeEach(function () {
    if (config('database.default') !== 'testing') {
        $this->markTestSkipped('Set TEST_DATABASE_URL to a dedicated test database.');
    }

    config([
        'app.key' => 'base64:'.base64_encode(random_bytes(32)),
        'services.google.client_id' => 'test-google-client-id',
        'services.google.client_secret' => 'test-google-client-secret',
        'services.google.redirect' => 'http://localhost:8000/auth/google/callback',
        'services.google.frontend_url' => 'http://localhost:5173/',
    ]);
});

function googleCallbackUrl(TestCase $testCase): string
{
    $redirect = $testCase->get('/auth/google/redirect');
    $redirect->assertRedirect();

    parse_str((string) parse_url((string) $redirect->headers->get('Location'), PHP_URL_QUERY), $query);

    return '/auth/google/callback?'.http_build_query([
        'code' => 'fixture-google-code',
        'state' => $query['state'] ?? '',
    ]);
}

test('Google OAuth creates a verified user and starts a web session', function () {
    Http::fake([
        'oauth2.googleapis.com/token' => Http::response(['access_token' => 'fixture-access-token'], 200),
        'openidconnect.googleapis.com/v1/userinfo' => Http::response([
            'sub' => 'google-user-123',
            'email' => 'traveller@example.com',
            'email_verified' => true,
            'name' => 'Kalaw Traveller',
        ], 200),
    ]);

    $callback = $this->get(googleCallbackUrl($this))
        ->assertRedirect('http://localhost:5173/?google=success');

    $user = User::query()->where('email', 'traveller@example.com')->firstOrFail();
    $rememberCookie = $callback->getCookie(Auth::guard('web')->getRecallerName());
    expect($user->name)->toBe('Kalaw Traveller')
        ->and($user->email_verified_at)->not->toBeNull()
        ->and($user->getRememberToken())->not->toBeNull()
        ->and($rememberCookie)->not->toBeNull()
        ->and($rememberCookie->getExpiresTime() - time())->toBeGreaterThan(365 * 24 * 60 * 60);
    $this->assertAuthenticatedAs($user, 'web');
    $this->getJson('/api/customer/me')
        ->assertOk()
        ->assertJsonPath('email', 'traveller@example.com');
});

test('Google OAuth rejects a callback with an invalid state', function () {
    Http::fake();

    $this->get('/auth/google/callback?code=fixture-google-code&state=wrong-state')
        ->assertStatus(419);

    Http::assertNothingSent();
    $this->assertGuest('web');
});

test('Google OAuth does not create an account for an unverified email', function () {
    Http::fake([
        'oauth2.googleapis.com/token' => Http::response(['access_token' => 'fixture-access-token'], 200),
        'openidconnect.googleapis.com/v1/userinfo' => Http::response([
            'sub' => 'google-user-123',
            'email' => 'traveller@example.com',
            'email_verified' => false,
            'name' => 'Kalaw Traveller',
        ], 200),
    ]);

    $this->get(googleCallbackUrl($this))
        ->assertRedirect('http://localhost:5173/?google=error');

    $this->assertDatabaseMissing('users', ['email' => 'traveller@example.com']);
    $this->assertGuest('web');
});
