<?php

namespace App\Providers;

use App\Security\LoginRateLimiter;
use App\Security\SuperAdmin;
use Carbon\CarbonImmutable;
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Contracts\Auth\Authenticatable;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Date;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Facades\RateLimiter;
use Illuminate\Support\ServiceProvider;
use Illuminate\Validation\Rules\Password;

class AppServiceProvider extends ServiceProvider
{
    /**
     * Register any application services.
     */
    public function register(): void
    {
        //
    }

    /**
     * Bootstrap any application services.
     */
    public function boot(): void
    {
        $this->configureDefaults();

        Gate::define('access-super-admin', fn (Authenticatable $user): bool => $user instanceof SuperAdmin && $user->canAccessDashboard());
        Gate::before(fn (Authenticatable $user): ?bool => $user instanceof SuperAdmin ? $user->canAccessDashboard() : null);

        RateLimiter::for('super-admin-login', fn (Request $request) => Limit::perMinute(config('superadmin.login.per_ip_per_minute'))
            ->by($request->ip() ?? 'unknown')
            ->response(fn (Request $request, array $headers) => LoginRateLimiter::response($headers)));
    }

    /**
     * Configure default behaviors for production-ready applications.
     */
    protected function configureDefaults(): void
    {
        Date::use(CarbonImmutable::class);

        DB::prohibitDestructiveCommands(
            app()->isProduction(),
        );

        Password::defaults(fn (): ?Password => app()->isProduction()
            ? Password::min(12)
                ->mixedCase()
                ->letters()
                ->numbers()
                ->symbols()
                ->uncompromised()
            : null,
        );
    }
}
