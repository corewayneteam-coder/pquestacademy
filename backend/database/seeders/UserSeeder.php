<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $password = Hash::make('password');
        
        DB::table('users')->insert([
            [
                'name' => 'Super Admin',
                'email' => 'admin@pyquest.test',
                'password' => $password,
                'role' => 'admin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Mr. Teacher',
                'email' => 'teacher@pyquest.test',
                'password' => $password,
                'role' => 'teacher',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Alex Student',
                'email' => 'student@pyquest.test',
                'password' => $password,
                'role' => 'student',
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ]);
        
        // Give student a wallet
        DB::table('wallets')->insert([
            'student_id' => 3,
            'xp' => 2450,
            'coins' => 650,
            'streak' => 12,
            'current_level' => 8,
            'created_at' => now(),
            'updated_at' => now(),
        ]);
    }
}
