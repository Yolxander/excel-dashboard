<?php

use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AIGenerationController;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\ProfileController;

// Welcome page (public) - Updated for Page Master app
Route::get('/', function () {
    return Inertia::render('Welcome');
})->name('welcome');

// Protected Routes (require authentication)
Route::middleware(['auth'])->group(function () {
    // Admin Dashboard Routes
    Route::get('/admin', [AdminController::class, 'index'])->name('admin.dashboard');
    Route::get('/admin/ai-generation', [AdminController::class, 'aiGeneration'])->name('admin.ai-generation');
    Route::get('/admin/api-testing', [AdminController::class, 'apiTesting'])->name('admin.api-testing');
    Route::get('/admin/users', [AdminController::class, 'users'])->name('admin.users');
    Route::get('/admin/analytics', [AdminController::class, 'analytics'])->name('admin.analytics');

    // Profile Routes
    Route::get('/profile', [ProfileController::class, 'show'])->name('profile');
    Route::post('/profile/update', [ProfileController::class, 'update'])->name('profile.update');
    Route::post('/profile/update-password', [ProfileController::class, 'updatePassword'])->name('profile.update-password');
});

// Authentication Routes (guest only)
Route::middleware(['guest'])->group(function () {
    Route::get('/login', [AuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AuthController::class, 'login']);
    Route::get('/register', [AuthController::class, 'showRegister'])->name('register');
    Route::post('/register', [AuthController::class, 'register']);
});

Route::post('/logout', [AuthController::class, 'logout'])->name('logout');

// AI Generation API Routes (protected)
Route::middleware(['auth'])->group(function () {
    // Core AI Generation Endpoints
    Route::post('/api/ai/generate-stages', [AIGenerationController::class, 'generateStages']);
    Route::post('/api/ai/generate-stage-details', [AIGenerationController::class, 'generateStageDetails']);
    Route::post('/api/ai/generate-todos', [AIGenerationController::class, 'generateTodos']);
    Route::post('/api/ai/generate-mindset-reminder', [AIGenerationController::class, 'generateMindsetReminder']);
    Route::post('/api/ai/analyze-book', [AIGenerationController::class, 'analyzeBook']);
    Route::post('/api/ai/regenerate-stage', [AIGenerationController::class, 'regenerateStage']);

    // Admin AI Statistics
    Route::get('/api/admin/ai-stats', [AIGenerationController::class, 'getGenerationStats']);
});

// Privacy Policy Route (public)
Route::get('/privacy-policy', function () {
    return Inertia::render('TermsOfService');
})->name('privacy-policy');

// Demo Request Route
Route::post('/demo-request', [App\Http\Controllers\DemoRequestController::class, 'store'])->name('demo-request.store');

// About Route (public)
Route::get('/about', function () {
    return Inertia::render('About');
})->name('about');

// Contact Route (public)
Route::get('/contact', function () {
    return Inertia::render('Contact');
})->name('contact');

// Support Route (public)
Route::get('/support', function () {
    return Inertia::render('Support');
})->name('support');

// Documentation Route (public)
Route::get('/documentation', function () {
    return Inertia::render('Documentation');
})->name('documentation');



// Security Route (public)
Route::get('/security', function () {
    return Inertia::render('Security');
})->name('security');

// Security & Privacy Route (protected - keeping for backward compatibility)
Route::middleware(['auth'])->group(function () {
    Route::get('/security-privacy', function () {
        return Inertia::render('SecurityPrivacy');
    })->name('security-privacy');
});

// Error handling route
Route::get('/error/{code}', function ($code) {
    return Inertia::render('Error', [
        'error' => [
            'code' => $code,
            'message' => 'We are currently experiencing some technical issues. It should be fixed soon.',
        ]
    ]);
})->name('error.show');

// Test route to demonstrate error handling (remove in production)
Route::get('/test-error', function () {
    throw new Exception('This is a test error to demonstrate the custom error handling');
})->name('test-error');
