<?php

namespace App\Http\Controllers\Api;

use Illuminate\Http\Request;
use Illuminate\Http\Response;
use Illuminate\Support\Facades\DB;

class HomePageViewController
{
    public function __invoke(Request $request): Response
    {
        abort_unless($request->isJson(), 415);
        $data = $request->validate([
            'event_id' => ['required', 'uuid:4'],
            'visitor_id' => ['required', 'uuid:4'],
            'path' => ['required', 'string', 'max:512', 'regex:~\A(?:/|/home(?:/[^/?#\\\\\s]+)*/?)\z~u'],
        ]);

        $path = rtrim($data['path'], '/');
        DB::table('home_page_views')->insertOrIgnore([
            'event_id' => strtolower($data['event_id']),
            'visitor_key' => hash_hmac('sha256', strtolower($data['visitor_id']), config('app.key')),
            'path' => $path === '' ? '/home' : $path,
            'viewed_at' => now('UTC'),
        ]);

        return response()->noContent();
    }
}
