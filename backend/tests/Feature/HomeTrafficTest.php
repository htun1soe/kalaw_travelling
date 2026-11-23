<?php

use App\Models\User;
use App\SuperAdmin\SuperAdmin;
use Carbon\CarbonImmutable;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Str;

if (getenv('TEST_DATABASE_URL')) {
    uses(RefreshDatabase::class);
}

beforeEach(function () {
    if (config('database.default') !== 'testing') {
        $this->markTestSkipped('Set TEST_DATABASE_URL to a dedicated MariaDB test database.');
    }

    config(['app.key' => 'base64:'.base64_encode(random_bytes(32))]);
});

test('a public view is anonymous and safe to retry', function () {
    $event = ['event_id' => (string) Str::uuid(), 'visitor_id' => (string) Str::uuid(), 'path' => '/'];
    $this->postJson('/api/analytics/home-views', $event)->assertNoContent();
    $this->postJson('/api/analytics/home-views', $event)->assertNoContent();
    $this->assertDatabaseCount('home_page_views', 1);
    $this->assertDatabaseHas('home_page_views', [
        'event_id' => $event['event_id'],
        'visitor_key' => hash_hmac('sha256', $event['visitor_id'], config('app.key')),
        'path' => '/home',
    ]);

    foreach (['/admin', '/homeish', '/testing/', '/home/trails?key=123', '/home#one', '/home/a\\b'] as $path) {
        $this->postJson('/api/analytics/home-views', [...$event, 'path' => $path])->assertJsonValidationErrors('path');
    }
    $this->post('/api/analytics/home-views', $event)->assertStatus(415);
    $this->postJson('/api/analytics/home-views', [...$event, 'visitor_id' => 'person'])->assertJsonValidationErrors('visitor_id');
});

test('the overview requires a super-admin session', function () {
    $this->getJson('/api/admin/overview')->assertUnauthorized();
    $this->actingAs(User::factory()->create(), 'web')->getJson('/api/admin/overview')->assertUnauthorized();
});

test('visits use rolling inactivity across pages and Myanmar reporting boundaries', function () {
    $admin = SuperAdmin::query()->create(['username' => 'owner', 'password' => 'fixture']);
    $this->actingAs($admin, 'superadmin');
    $this->travelTo(CarbonImmutable::parse('2026-11-23 12:00', 'Asia/Yangon'));
    foreach ([
        ['a', '16 23:50', '/home'], // Before the seven-day window.
        ['a', '17 00:05', '/home/walks'],
        ['a', '17 00:34', '/home'],
        ['a', '17 01:04', '/home'], // Exactly 30 minutes since the preceding view.
        ['b', '17 01:05', '/home/walks'],
        ['b', '17 01:05', '/home/walks'], // Two events in one second.
        ['a', '23 09:00', '/home'],
    ] as [$visitor, $local, $path]) {
        DB::table('home_page_views')->insert([
            'event_id' => (string) Str::uuid(), 'visitor_key' => hash('sha256', $visitor), 'path' => $path,
            'viewed_at' => CarbonImmutable::parse('2026-11-'.$local, 'Asia/Yangon')->utc(),
        ]);
    }

    $this->getJson('/api/admin/overview')->assertOk()
        ->assertJsonPath('totals', ['visitors' => 2, 'visits' => 3, 'views' => 6])
        ->assertJsonCount(7, 'daily')
        ->assertJsonPath('daily.0', ['date' => '2026-11-17', 'visits' => 2, 'views' => 5])
        ->assertJsonPath('daily.1.visits', 0)
        ->assertJsonPath('daily.6.visits', 1)
        ->assertJsonPath('paths.0', ['path' => '/home', 'views' => 3, 'visitors' => 1])
        ->assertJsonPath('paths.1.visitors', 2)
        ->assertJsonPath('visitors.0.label', substr(hash('sha256', 'a'), 0, 12))
        ->assertJsonPath('visitors.0.visits', 2)->assertJsonPath('visitors.0.views', 4)
        ->assertJsonPath('visitors.0.paths', [['path' => '/home', 'views' => 3], ['path' => '/home/walks', 'views' => 1]])
        ->assertJsonPath('visitors.1.paths', [['path' => '/home/walks', 'views' => 2]])
        ->assertJsonPath('visitors.1.visits', 1);
    $this->getJson('/api/admin/overview?days=30')->assertOk()->assertJsonCount(30, 'daily')
        ->assertJsonPath('totals', ['visitors' => 2, 'visits' => 4, 'views' => 7]);
    $this->getJson('/api/admin/overview?days=0')->assertJsonValidationErrors('days');
});

test('the per-visitor table paginates independent browser totals', function () {
    $this->actingAs(SuperAdmin::query()->create(['username' => 'owner', 'password' => 'fixture']), 'superadmin');
    $this->getJson('/api/admin/overview')->assertOk()->assertJsonCount(0, 'visitors')
        ->assertJsonPath('totals', ['visitors' => 0, 'visits' => 0, 'views' => 0]);
    for ($i = 0; $i < 11; $i++) {
        $this->postJson('/api/analytics/home-views', [
            'visitor_id' => (string) Str::uuid(), 'event_id' => (string) Str::uuid(), 'path' => '/home/trails/',
        ])->assertNoContent();
    }
    $this->getJson('/api/admin/overview?visitor_page=2')->assertOk()->assertJsonCount(1, 'visitors')
        ->assertJsonPath('visitor_page', 2)->assertJsonPath('last_visitor_page', 2)
        ->assertJsonPath('paths.0.path', '/home/trails')
        ->assertJsonPath('totals', ['visitors' => 11, 'visits' => 11, 'views' => 11]);
});

test('calendar filters count visits by local hour, day and month across boundaries', function () {
    $this->actingAs(SuperAdmin::query()->create(['username' => 'owner', 'password' => 'fixture']), 'superadmin');
    $this->travelTo(CarbonImmutable::parse('2024-03-01 01:15', 'Asia/Yangon'));
    foreach ([
        ['a', '2023-12-31 23:56'], ['a', '2024-01-01 00:05'],
        ['a', '2024-02-28 23:52'], ['a', '2024-02-29 00:07'], ['a', '2024-02-29 00:45'],
        ['b', '2024-02-29 23:50'], ['b', '2024-03-01 00:05'], ['b', '2024-03-01 00:35'],
        ['a', '2024-03-01 01:00'], ['future', '2024-03-01 02:00'],
    ] as [$visitor, $time]) {
        DB::table('home_page_views')->insert([
            'event_id' => (string) Str::uuid(), 'visitor_key' => hash('sha256', $visitor), 'path' => '/home/'.$visitor,
            'viewed_at' => CarbonImmutable::parse($time, 'Asia/Yangon')->utc(),
        ]);
    }

    $this->getJson('/api/admin/overview?period=daily')->assertOk()->assertJsonCount(24, 'series')
        ->assertJsonPath('interval', 'hour')->assertJsonPath('totals', ['visitors' => 2, 'visits' => 2, 'views' => 3])
        ->assertJsonPath('series.0', ['date' => '2024-03-01T00:00', 'visits' => 1, 'views' => 2])
        ->assertJsonPath('series.1.visits', 1)->assertJsonPath('series.2.visits', null)
        ->assertJsonPath('paths.0.path', '/home/b')->assertJsonPath('paths.0.views', 2)
        ->assertJsonPath('visitors.0.views', 1);

    $this->getJson('/api/admin/overview?period=monthly&date=2024-02-14')->assertOk()->assertJsonCount(29, 'series')
        ->assertJsonPath('interval', 'day')->assertJsonPath('start', '2024-02-01')->assertJsonPath('end', '2024-02-29')
        ->assertJsonPath('totals', ['visitors' => 2, 'visits' => 3, 'views' => 4])
        ->assertJsonPath('series.0.visits', 0)->assertJsonPath('series.27.visits', 1)
        ->assertJsonPath('series.28', ['date' => '2024-02-29', 'visits' => 2, 'views' => 3]);

    $this->getJson('/api/admin/overview?period=yearly')->assertOk()->assertJsonCount(12, 'series')
        ->assertJsonPath('interval', 'month')->assertJsonPath('totals', ['visitors' => 2, 'visits' => 5, 'views' => 8])
        ->assertJsonPath('series.0', ['date' => '2024-01-01', 'visits' => 0, 'views' => 1])
        ->assertJsonPath('series.1.visits', 3)->assertJsonPath('series.2.visits', 2)->assertJsonPath('series.3.visits', null);
    $this->getJson('/api/admin/overview?period=yearly&date=2023-07-15')->assertOk()
        ->assertJsonPath('totals.views', 1)->assertJsonPath('series.11.visits', 1);
    $this->getJson('/api/admin/overview?period=monthly&date=2024-04-01')->assertJsonValidationErrors('date');
    $this->getJson('/api/admin/overview?period=weekly')->assertJsonValidationErrors('period');
});
