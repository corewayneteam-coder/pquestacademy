<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\StudentController;
use App\Http\Controllers\Api\TeacherController;
use App\Http\Controllers\Api\AdminController;

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::post('/logout', [AuthController::class, 'logout']);
    Route::get('/me', [AuthController::class, 'me']);

    // Student Routes
    Route::prefix('student')->group(function () {
        Route::get('/dashboard', [StudentController::class, 'dashboard']);
        Route::get('/adventure-map', [StudentController::class, 'adventureMap']);
        Route::get('/worlds', [StudentController::class, 'worlds']);
        Route::get('/worlds/{id}', [StudentController::class, 'world']);
        Route::get('/levels/{id}', [StudentController::class, 'level']);
        Route::get('/practice-games', [StudentController::class, 'practiceGames']);
        Route::get('/games/{id}', [StudentController::class, 'game']);
        Route::post('/games/{id}/submit', [StudentController::class, 'submitGame']);
        Route::get('/daily-missions', [StudentController::class, 'dailyMissions']);
        Route::post('/daily-missions/{id}/claim', [StudentController::class, 'claimMission']);
        Route::get('/achievements', [StudentController::class, 'achievements']);
        Route::get('/leaderboard', [StudentController::class, 'leaderboard']);
        Route::get('/progress', [StudentController::class, 'progress']);
        Route::get('/rewards', [StudentController::class, 'rewards']);
        Route::post('/rewards/{id}/unlock', [StudentController::class, 'unlockReward']);
        Route::get('/profile', [StudentController::class, 'profile']);
        Route::put('/profile', [StudentController::class, 'updateProfile']);
    });

    // Teacher Routes
    Route::prefix('teacher')->group(function () {
        Route::get('/dashboard', [TeacherController::class, 'dashboard']);
        Route::get('/students', [TeacherController::class, 'students']);
        Route::get('/classes', [TeacherController::class, 'classes']);
        Route::get('/reports', [TeacherController::class, 'reports']);
    });

    // Admin Routes
    Route::prefix('admin')->group(function () {
        Route::get('/dashboard', [AdminController::class, 'dashboard']);
        // Simplified CRUD
        Route::apiResource('schools', AdminController::class);
        Route::apiResource('classes', AdminController::class);
        Route::apiResource('teachers', AdminController::class);
        Route::apiResource('students', AdminController::class);
        Route::apiResource('worlds', AdminController::class);
        Route::apiResource('levels', AdminController::class);
        Route::apiResource('games', AdminController::class);
        Route::apiResource('questions', AdminController::class);
        Route::apiResource('achievements', AdminController::class);
        Route::apiResource('daily-missions', AdminController::class);
        Route::apiResource('rewards', AdminController::class);
        Route::apiResource('plans', AdminController::class);
        Route::get('/reports', [AdminController::class, 'reports']);
    });
});
