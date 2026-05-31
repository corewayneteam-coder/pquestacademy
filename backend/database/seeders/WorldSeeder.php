<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class WorldSeeder extends Seeder
{
    public function run(): void
    {
        $worlds = [
            ['title' => 'Python Basics', 'description' => 'What is Python? Print, comments, strings, and numbers.', 'difficulty' => 'Beginner', 'order' => 1],
            ['title' => 'Variables & Data', 'description' => 'Variables, naming rules, data types.', 'difficulty' => 'Beginner', 'order' => 2],
            ['title' => 'Strings', 'description' => 'Quotes, joining, f-strings, methods.', 'difficulty' => 'Intermediate', 'order' => 3],
            ['title' => 'Numbers & Operators', 'description' => 'Arithmetic, division, modulus.', 'difficulty' => 'Intermediate', 'order' => 4],
            ['title' => 'Conditions', 'description' => 'Booleans, if, elif, else.', 'difficulty' => 'Intermediate', 'order' => 5],
            ['title' => 'Loops', 'description' => 'For loops, while loops, break.', 'difficulty' => 'Advanced', 'order' => 6],
            ['title' => 'Lists', 'description' => 'List basics, indexing, append.', 'difficulty' => 'Advanced', 'order' => 7],
            ['title' => 'Functions', 'description' => 'Define function, call, parameters.', 'difficulty' => 'Advanced', 'order' => 8],
            ['title' => 'Dictionaries', 'description' => 'Keys, values, update.', 'difficulty' => 'Advanced', 'order' => 9],
            ['title' => 'Projects', 'description' => 'Calculator, quiz app, final championship.', 'difficulty' => 'Master', 'order' => 10],
        ];

        foreach ($worlds as $w) {
            DB::table('worlds')->insert([
                'title' => $w['title'],
                'description' => $w['description'],
                'difficulty' => $w['difficulty'],
                'order' => $w['order'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
