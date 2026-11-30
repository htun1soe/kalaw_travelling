<?php

namespace App\Security;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Gate;
use Illuminate\Support\Str;

class SessionController extends Controller
{
    public function csrf(Request $request): JsonResponse
    {
        return response()->json(['token' => $request->session()->token()])
            ->header('Cache-Control', 'no-store');
    }

    public function login(Request $request, DevelopmentAccount $developmentAccount, LoginRateLimiter $limiter): JsonResponse
    {
        $credentials = $request->validate([
            'username' => ['required', 'string', 'alpha_dash:ascii', 'max:64'],
            'password' => ['required', 'string', 'max:72'],
        ]);
        $username = Str::lower($credentials['username']);

        $authenticated = $limiter->attempt($username, function () use ($credentials, $username, $developmentAccount): bool {
            $password = $credentials['password'];
            $login = ['username' => $username, 'password' => $password];
            if (! $developmentAccount->sync()) {
                $login['managed_by_env'] = null;
            }

            $guard = Auth::guard('superadmin');
            if (strlen($password) > 72 || str_contains($password, "\0") || ! $guard->attempt($login)) {
                return false;
            }
            if (Gate::forUser($guard->user())->denies('access-super-admin')) {
                $guard->logout();

                return false;
            }

            return true;
        });

        if (! $authenticated) {
            return response()->json(['message' => 'Invalid email or password.'], 401)
                ->header('Cache-Control', 'no-store');
        }

        $request->session()->regenerate();

        return $this->me($request);
    }

    public function me(Request $request): JsonResponse
    {
        return response()->json([
            'username' => $request->user('superadmin')->username,
            'role' => 'super_admin',
        ])
            ->header('Cache-Control', 'no-store');
    }

    public function logout(Request $request): Response
    {
        Auth::guard('superadmin')->logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return response()->noContent();
    }
}
