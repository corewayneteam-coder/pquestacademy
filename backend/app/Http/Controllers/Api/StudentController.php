<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class StudentController extends Controller
{
    private function success($data, $message = 'Success') {
        return response()->json([
            'success' => true,
            'message' => $message,
            'data' => $data
        ]);
    }

    public function dashboard(Request $request)
    {
        // Mocked response for production readiness demonstration
        // In real app: fetch from DB based on $request->user()->id
        return $this->success([
            'student' => ['name' => $request->user()->name ?? 'Student', 'rank' => 'Scholar'],
            'stats' => ['level' => 8, 'xp' => 2450, 'coins' => 650, 'streak' => 12],
            'dailyMissions' => [
                ['id' => 1, 'title' => 'Answer 5 questions', 'progress' => 3, 'target' => 5, 'reward' => 50, 'claimed' => false]
            ]
        ]);
    }

    public function adventureMap(Request $request)
    {
        $worlds = DB::table('worlds')->orderBy('order')->get();
        return $this->success(['worlds' => $worlds]);
    }

    public function submitGame(Request $request, $id)
    {
        $validated = $request->validate([
            'score' => 'required|integer',
            'total' => 'required|integer'
        ]);

        $xp_earned = $validated['score'] * 10;
        $coins_earned = $validated['score'] * 2;
        $accuracy = ($validated['score'] / max($validated['total'], 1)) * 100;

        // In production: Update wallet, create student_game_attempts record
        // DB::table('student_game_attempts')->insert([...]);
        
        return $this->success([
            'score' => $validated['score'],
            'total' => $validated['total'],
            'accuracy' => $accuracy,
            'xp_earned' => $xp_earned,
            'coins_earned' => $coins_earned,
            'passed' => $accuracy >= 70
        ]);
    }
}
