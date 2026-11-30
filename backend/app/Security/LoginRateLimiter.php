<?php

namespace App\Security;

use Closure;
use Illuminate\Contracts\Cache\LockProvider;
use Illuminate\Http\Exceptions\HttpResponseException;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\RateLimiter;
use LogicException;

class LoginRateLimiter
{
    public function attempt(string $username, Closure $authenticate): bool
    {
        $key = 'super-admin-login:account:'.hash('sha256', $username);
        $store = Cache::store(config('cache.limiter'))->getStore();
        if (! $store instanceof LockProvider) {
            throw new LogicException('The login rate limiter requires a cache store with atomic lock support.');
        }
        $lock = $store->lock($key.':lock', 30);

        // Serialize checks across IPs so concurrent failures cannot bypass the cooldown.
        if (! $lock->get()) {
            throw new HttpResponseException(self::response(['Retry-After' => '1']));
        }

        try {
            if (RateLimiter::tooManyAttempts($key.':cooldown', 1)) {
                throw new HttpResponseException(self::response([
                    'Retry-After' => (string) max(1, RateLimiter::availableIn($key.':cooldown')),
                ]));
            }

            if ($authenticate()) {
                RateLimiter::clear($key.':failures');

                return true;
            }

            $failures = RateLimiter::hit($key.':failures', config('superadmin.login.account_window_seconds'));
            if ($failures >= config('superadmin.login.account_max_failures')) {
                RateLimiter::hit($key.':cooldown', config('superadmin.login.account_cooldown_seconds'));
                RateLimiter::clear($key.':failures');
            }

            return false;
        } finally {
            $lock->release();
        }
    }

    /** @param array<string, int|string> $headers */
    public static function response(array $headers): JsonResponse
    {
        return response()->json([
            'message' => 'Too many login attempts. Please try again shortly.',
        ], 429, $headers)->header('Cache-Control', 'no-store');
    }
}
