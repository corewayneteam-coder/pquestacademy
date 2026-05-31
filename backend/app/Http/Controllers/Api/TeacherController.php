<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TeacherController extends Controller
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
            'totalStudents' => 145,
            'classProgress' => 68,
            'averageAccuracy' => 84,
            'activeAssignments' => 3
        ]);
    }

    public function students(Request $request)
    {
        // Example logic
        return $this->success([
            ['id' => 1, 'name' => 'Alex Student', 'level' => 8, 'accuracy' => 92],
            ['id' => 2, 'name' => 'Emma T.', 'level' => 12, 'accuracy' => 98],
            ['id' => 3, 'name' => 'Lucas M.', 'level' => 5, 'accuracy' => 64],
        ]);
    }

    public function classes(Request $request)
    {
        return $this->success([
            ['id' => 1, 'name' => '8th Grade Science', 'students' => 32],
            ['id' => 2, 'name' => '9th Grade Tech', 'students' => 28]
        ]);
    }

    public function reports(Request $request)
    {
        return $this->success([
            'weakTopics' => ['Conditions', 'Loops'],
            'strongTopics' => ['Variables', 'Strings']
        ]);
    }
}
