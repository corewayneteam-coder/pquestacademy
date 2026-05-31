<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class QuestionSeeder extends Seeder
{
    public function run(): void
    {
        $questions = [];
        
        $topics = [
            'Print/Strings' => ['count' => 45, 'types' => ['Output Guess', 'Bug Fix Challenge', 'String Master']],
            'Variables' => ['count' => 35, 'types' => ['Fill in the Code', 'Predict the Variable', 'True or False']],
            'Math/Operators' => ['count' => 30, 'types' => ['Math Code Game', 'Output Guess', 'Python Quiz Battle']],
            'Conditions' => ['count' => 30, 'types' => ['If Else Path', 'Match the Concept', 'True or False']],
            'Loops' => ['count' => 30, 'types' => ['Loop Counter', 'Output Guess', 'Syntax Sprint']],
            'Lists' => ['count' => 25, 'types' => ['List Index Game', 'Bug Fix Challenge', 'Code Block Builder']],
            'Functions' => ['count' => 20, 'types' => ['Function Fighter', 'Debug Detective', 'Fill in the Code']],
            'Dictionaries' => ['count' => 15, 'types' => ['Python Quiz Battle', 'Match the Concept', 'Output Guess']],
            'Boss Challenge' => ['count' => 20, 'types' => ['Boss Challenge', 'Battle Arena', 'Final Championship']]
        ];

        $qId = 1;

        foreach ($topics as $topic => $data) {
            for ($i = 0; $i < $data['count']; $i++) {
                $type = $data['types'][array_rand($data['types'])];
                
                $questions[] = [
                    'game_type' => $type,
                    'topic' => $topic,
                    'difficulty' => $i < ($data['count']/3) ? 'Beginner' : ($i < ($data['count']*2/3) ? 'Intermediate' : 'Advanced'),
                    'question' => "Sample question $i for $topic regarding $type?",
                    'code_snippet' => $i % 2 === 0 ? "print('Hello World $i')" : null,
                    'options_json' => json_encode(["Option A", "Option B", "Option C", "Option D"]),
                    'correct_answer_json' => json_encode("Option A"),
                    'explanation' => "This is the generated explanation for question $qId about $topic.",
                    'xp_reward' => rand(10, 50),
                    'coin_reward' => rand(2, 10),
                    'created_at' => now(),
                    'updated_at' => now(),
                ];
                $qId++;
            }
        }

        // Insert in chunks of 50 to avoid memory limit issues
        foreach (array_chunk($questions, 50) as $chunk) {
            DB::table('questions')->insert($chunk);
        }
    }
}
