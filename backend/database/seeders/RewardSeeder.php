<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class RewardSeeder extends Seeder
{
    public function run(): void
    {
        $rewards = [
            ['title' => 'Ninja Coder', 'type' => 'avatar', 'icon' => '🥷', 'price_coins' => 100],
            ['title' => 'Robot Bot', 'type' => 'avatar', 'icon' => '🤖', 'price_coins' => 200],
            ['title' => 'Wizard', 'type' => 'avatar', 'icon' => '🧙', 'price_coins' => 300],
            ['title' => 'Ocean Blue', 'type' => 'theme', 'icon' => '🌊', 'price_coins' => 150],
            ['title' => 'Sunset', 'type' => 'theme', 'icon' => '🌅', 'price_coins' => 150],
            ['title' => 'Double XP (24h)', 'type' => 'power_up', 'icon' => '⚡', 'price_coins' => 500],
        ];

        foreach ($rewards as $r) {
            DB::table('rewards')->insert([
                'title' => $r['title'],
                'type' => $r['type'],
                'icon' => $r['icon'],
                'price_coins' => $r['price_coins'],
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }
    }
}
