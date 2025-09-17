<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Log;
use App\Services\PageMasterAIService;

class AdminController extends Controller
{
    public function index()
    {
        // Get admin dashboard statistics
        $stats = [
            'totalUsers' => \App\Models\User::count(),
            'totalBooks' => \App\Models\Book::count(),
            'totalStages' => \App\Models\Stage::count(),
            'totalTodos' => \App\Models\Todo::count(),
            'aiRequestsToday' => \App\Models\AIRequest::whereDate('created_at', today())->count(),
            'aiRequestsThisWeek' => \App\Models\AIRequest::whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])->count(),
            'aiRequestsThisMonth' => \App\Models\AIRequest::whereMonth('created_at', now()->month)->count(),
        ];

        // Get recent AI requests
        $recentAIRequests = \App\Models\AIRequest::with('user')
            ->orderBy('created_at', 'desc')
            ->limit(10)
            ->get();

        // Get AI usage statistics by type
        $aiUsageStats = \App\Models\AIRequest::selectRaw('type, COUNT(*) as count')
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy('type')
            ->get();

        return Inertia::render('Admin/Dashboard', [
            'stats' => $stats,
            'recentAIRequests' => $recentAIRequests,
            'aiUsageStats' => $aiUsageStats,
        ]);
    }

    public function aiGeneration()
    {
        return Inertia::render('Admin/AIGeneration');
    }

    public function apiTesting()
    {
        return Inertia::render('Admin/APITesting');
    }

    public function users()
    {
        $users = \App\Models\User::withCount(['books', 'stages', 'todos'])
            ->orderBy('created_at', 'desc')
            ->paginate(20);

        return Inertia::render('Admin/Users', [
            'users' => $users,
        ]);
    }

    public function analytics()
    {
        // Get analytics data for charts
        $userGrowth = \App\Models\User::selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        $aiUsageTrend = \App\Models\AIRequest::selectRaw('DATE(created_at) as date, COUNT(*) as count')
            ->where('created_at', '>=', now()->subDays(30))
            ->groupBy('date')
            ->orderBy('date')
            ->get();

        return Inertia::render('Admin/Analytics', [
            'userGrowth' => $userGrowth,
            'aiUsageTrend' => $aiUsageTrend,
        ]);
    }
}
