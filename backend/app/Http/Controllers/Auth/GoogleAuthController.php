<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Client\ConnectionException;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Str;

class GoogleAuthController extends Controller
{
    public function redirectToProvider(Request $request): RedirectResponse
    {
        $clientId = config('services.google.client_id');
        $redirectUri = config('services.google.redirect');

        abort_unless(is_string($clientId) && $clientId !== '' && is_string($redirectUri) && $redirectUri !== '', 503, 'Google sign-in is not configured.');

        $state = Str::random(64);
        $request->session()->put('google_oauth_state', $state);

        $query = http_build_query([
            'client_id' => $clientId,
            'redirect_uri' => $redirectUri,
            'response_type' => 'code',
            'scope' => 'openid email profile',
            'state' => $state,
            'prompt' => 'select_account',
        ]);

        return redirect()->away('https://accounts.google.com/o/oauth2/v2/auth?'.$query);
    }

    public function handleProviderCallback(Request $request): RedirectResponse
    {
        $expectedState = $request->session()->pull('google_oauth_state');
        $providedState = $request->query('state');

        abort_unless(
            is_string($expectedState)
                && is_string($providedState)
                && hash_equals($expectedState, $providedState),
            419,
            'Invalid Google sign-in state.',
        );

        if ($request->query('error') === 'access_denied') {
            return $this->frontendRedirect('cancelled');
        }

        $code = $request->query('code');
        if (! is_string($code) || $code === '') {
            return $this->frontendRedirect('error');
        }

        try {
            $tokenResponse = Http::asForm()
                ->acceptJson()
                ->timeout(10)
                ->post('https://oauth2.googleapis.com/token', [
                    'code' => $code,
                    'client_id' => config('services.google.client_id'),
                    'client_secret' => config('services.google.client_secret'),
                    'redirect_uri' => config('services.google.redirect'),
                    'grant_type' => 'authorization_code',
                ]);
        } catch (ConnectionException $exception) {
            Log::warning('Google OAuth token exchange could not reach Google.', [
                'exception' => $exception::class,
            ]);

            return $this->frontendRedirect('unavailable');
        }

        if (! $tokenResponse->successful()) {
            Log::warning('Google OAuth token exchange was rejected.', [
                'status' => $tokenResponse->status(),
            ]);

            return $this->frontendRedirect('error');
        }

        $accessToken = $tokenResponse->json('access_token');
        if (! is_string($accessToken) || $accessToken === '') {
            Log::warning('Google OAuth token response did not contain an access token.');

            return $this->frontendRedirect('error');
        }

        try {
            $profileResponse = Http::withToken($accessToken)
                ->acceptJson()
                ->timeout(10)
                ->get('https://openidconnect.googleapis.com/v1/userinfo');
        } catch (ConnectionException $exception) {
            Log::warning('Google user profile request could not reach Google.', [
                'exception' => $exception::class,
            ]);

            return $this->frontendRedirect('unavailable');
        }

        if (! $profileResponse->successful()) {
            Log::warning('Google user profile request was rejected.', [
                'status' => $profileResponse->status(),
            ]);

            return $this->frontendRedirect('error');
        }

        $profile = $profileResponse->json();
        $email = is_array($profile) && is_string($profile['email'] ?? null)
            ? Str::lower(trim($profile['email']))
            : '';

        if (
            ! is_array($profile)
            || ! is_string($profile['sub'] ?? null)
            || $email === ''
            || filter_var($email, FILTER_VALIDATE_EMAIL) === false
            || ($profile['email_verified'] ?? false) !== true
        ) {
            Log::warning('Google returned a profile without a verified email address.');

            return $this->frontendRedirect('error');
        }

        $user = User::query()->where('email', $email)->first();
        if ($user === null) {
            $user = new User;
            $user->email = $email;
            $user->name = is_string($profile['name'] ?? null) && trim($profile['name']) !== ''
                ? trim($profile['name'])
                : Str::before($email, '@');
            $user->password = Str::random(64);
        }

        if ($user->email_verified_at === null) {
            $user->email_verified_at = now();
        }

        $user->save();

        Auth::guard('web')->login($user, true);
        $request->session()->regenerate();

        return $this->frontendRedirect('success')->header('Cache-Control', 'no-store');
    }

    private function frontendRedirect(string $result): RedirectResponse
    {
        $frontendUrl = config('services.google.frontend_url');
        $scheme = is_string($frontendUrl) ? parse_url($frontendUrl, PHP_URL_SCHEME) : null;

        abort_unless(
            is_string($frontendUrl)
                && filter_var($frontendUrl, FILTER_VALIDATE_URL) !== false
                && in_array($scheme, ['http', 'https'], true),
            500,
            'Google sign-in frontend URL is not configured correctly.',
        );

        $separator = str_contains($frontendUrl, '?') ? '&' : '?';

        return redirect()->away($frontendUrl.$separator.http_build_query(['google' => $result]));
    }
}
