<?php

namespace App\SuperAdmin;

use Carbon\CarbonImmutable;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class OverviewController
{
    private const TIMEZONE = 'Asia/Yangon';

    private const VISITORS_PER_PAGE = 10;

    public function __invoke(Request $request): JsonResponse
    {
        $now = CarbonImmutable::now(self::TIMEZONE);
        $request->validate([
            'period' => ['required_with:date', 'in:daily,monthly,yearly', 'prohibits:days'],
            'date' => ['sometimes', 'date_format:Y-m-d', 'after_or_equal:1001-01-01', 'before_or_equal:'.$now->toDateString()],
            'days' => ['sometimes', 'integer', 'in:7,30'],
            'visitor_page' => ['sometimes', 'integer', 'min:1'],
        ]);
        $period = $request->input('period');
        $anchor = CarbonImmutable::parse($request->input('date', $now->toDateString()), self::TIMEZONE);
        [$start, $end, $unit] = match ($period) {
            'daily' => [$anchor, $anchor->addDay(), 'hour'],
            'monthly' => [$anchor->startOfMonth(), $anchor->startOfMonth()->addMonth(), 'day'],
            'yearly' => [$anchor->startOfYear(), $anchor->startOfYear()->addYear(), 'month'],
            default => [$now->startOfDay()->subDays($request->integer('days', 7) - 1), $now->startOfDay()->addDay(), 'day'],
        };
        $report = DB::transaction(fn () => $this->report($start, $end, $now, $unit, $request->integer('visitor_page', 1)));
        if ($period === null) {
            // Earlier API clients request a rolling 7- or 30-day report.
            $report['daily'] = $report['series'];
        }

        return response()->json($report)->header('Cache-Control', 'private, no-store');
    }

    /** @return array<string, mixed> */
    private function report(CarbonImmutable $start, CarbonImmutable $end, CarbonImmutable $now, string $unit, int $page): array
    {
        $from = $start->utc();
        $through = $end->subSecond()->min($now)->utc();
        $views = DB::table('home_page_views')->whereBetween('viewed_at', [$from, $through]);
        $unique = (clone $views)->distinct()->count('visitor_key');

        // Include the preceding 30 minutes so a visit in progress at midnight is counted only once.
        $timeline = DB::table('home_page_views')
            ->whereBetween('viewed_at', [$from->subMinutes(30), $through])
            ->select('viewed_at', 'visitor_key')
            ->selectRaw('LAG(viewed_at) OVER (PARTITION BY visitor_key ORDER BY viewed_at, id) AS previous_view');
        $events = DB::query()->fromSub($timeline, 'timeline')->where('viewed_at', '>=', $from);
        $visitCount = 'SUM(CASE WHEN previous_view IS NULL OR viewed_at >= previous_view + INTERVAL 30 MINUTE THEN 1 ELSE 0 END)';
        [$sqlFormat, $dateFormat] = match ($unit) {
            'hour' => ['%Y-%m-%dT%H:00', 'Y-m-d\TH:00'],
            'month' => ['%Y-%m-01', 'Y-m-d'],
            default => ['%Y-%m-%d', 'Y-m-d'],
        };
        $counts = (clone $events)
            ->selectRaw('DATE_FORMAT(CONVERT_TZ(viewed_at, ?, ?), ?) AS bucket', ['+00:00', $start->format('P'), $sqlFormat])
            ->selectRaw("COUNT(*) AS views, $visitCount AS visits")
            ->groupBy('bucket')->get()->keyBy('bucket');
        $series = [];
        for ($date = $start; $date < $end; $date = $date->addUnit($unit)) {
            $bucket = $date->format($dateFormat);
            $row = $counts->get($bucket);
            $series[] = [
                'date' => $bucket,
                'visits' => $date > $now ? null : (int) ($row->visits ?? 0),
                'views' => $date > $now ? null : (int) ($row->views ?? 0),
            ];
        }

        $lastPage = max(1, (int) ceil($unique / self::VISITORS_PER_PAGE));
        $page = min($page, $lastPage);
        $visitorRows = (clone $events)->select('visitor_key')
            ->selectRaw("COUNT(*) AS views, $visitCount AS visits, MAX(viewed_at) AS last_seen")
            ->groupBy('visitor_key')->orderByDesc('last_seen')->orderBy('visitor_key')
            ->forPage($page, self::VISITORS_PER_PAGE)->get();
        $rankedPaths = (clone $views)->whereIn('visitor_key', $visitorRows->pluck('visitor_key'))
            ->select('visitor_key', 'path')->selectRaw('COUNT(*) AS views')
            ->selectRaw('ROW_NUMBER() OVER (PARTITION BY visitor_key ORDER BY COUNT(*) DESC, path) AS position')
            ->groupBy('visitor_key', 'path');
        $pagesByVisitor = DB::query()->fromSub($rankedPaths, 'ranked_paths')
            ->where('position', '<=', 10)->orderBy('position')->get()->groupBy('visitor_key');
        $visitors = $visitorRows->map(fn ($row) => [
            'label' => substr($row->visitor_key, 0, 12),
            'visits' => (int) $row->visits, 'views' => (int) $row->views,
            'last_seen' => CarbonImmutable::parse($row->last_seen, 'UTC')->toIso8601String(),
            'paths' => $pagesByVisitor->get($row->visitor_key)->map(fn ($path) => [
                'path' => $path->path, 'views' => (int) $path->views,
            ]),
        ]);
        $paths = (clone $views)->select('path')->selectRaw('COUNT(*) AS views, COUNT(DISTINCT visitor_key) AS visitors')
            ->groupBy('path')->orderByDesc('views')->orderBy('path')->limit(10)->get();

        return [
            'timezone' => self::TIMEZONE,
            'start' => $start->toDateString(), 'end' => $end->subDay()->toDateString(), 'interval' => $unit,
            'totals' => ['visitors' => $unique, 'visits' => array_sum(array_column($series, 'visits')), 'views' => array_sum(array_column($series, 'views'))],
            'series' => $series, 'paths' => $paths,
            'visitors' => $visitors, 'visitor_page' => $page, 'last_visitor_page' => $lastPage,
        ];
    }
}
