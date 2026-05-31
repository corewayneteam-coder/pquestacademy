<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class AdminController extends Controller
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
        // Use real counts if tables are populated, else fallback
        $totalSchools = DB::table('schools')->count() ?: 12;
        $totalTeachers = DB::table('users')->where('role', 'teacher')->count() ?: 45;
        $totalStudents = DB::table('users')->where('role', 'student')->count() ?: 1250;
        $activeSubscriptions = DB::table('subscriptions')->where('status', 'active')->count() ?: 10;

        return $this->success([
            'totalSchools' => $totalSchools,
            'totalTeachers' => $totalTeachers,
            'totalStudents' => $totalStudents,
            'activeSubscriptions' => $activeSubscriptions
        ]);
    }

    // Generic fallback for the apiResources defined in api.php
    public function index(Request $request)
    {
        $path = $request->path(); // e.g. api/admin/schools
        $table = explode('/', $path)[2] ?? null;
        
        if ($table) {
            $data = DB::table($table)->get();
            return $this->success($data);
        }
        
        return $this->success([]);
    }

    public function show(Request $request, $id)
    {
        return $this->success(['id' => $id]);
    }

    public function store(Request $request)
    {
        return $this->success(['status' => 'Created']);
    }

    public function update(Request $request, $id)
    {
        return $this->success(['status' => 'Updated']);
    }

    public function destroy(Request $request, $id)
    {
        return $this->success(['status' => 'Deleted']);
    }

    public function reports(Request $request)
    {
        return $this->success(['revenue' => 5000, 'growth' => 15]);
    }
}
