<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('levels', function (Blueprint $table) {

            $table->id();
            $table->unsignedBigInteger('world_id');
            $table->string('title');
            $table->text('description')->nullable();
            $table->string('topic');
            $table->string('game_type');
            $table->integer('order')->default(0);
            $table->string('difficulty')->default('Beginner');
            $table->integer('xp_reward')->default(50);
            $table->integer('coin_reward')->default(10);
            $table->unsignedBigInteger('unlock_level_id')->nullable();
            $table->string('status')->default('active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('levels');
    }
};
