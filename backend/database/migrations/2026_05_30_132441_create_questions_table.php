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
        Schema::create('questions', function (Blueprint $table) {

            $table->id();
            $table->unsignedBigInteger('game_id')->nullable();
            $table->unsignedBigInteger('world_id')->nullable();
            $table->unsignedBigInteger('level_id')->nullable();
            $table->string('game_type');
            $table->string('topic');
            $table->string('difficulty')->default('Beginner');
            $table->text('question');
            $table->text('code_snippet')->nullable();
            $table->json('options_json')->nullable();
            $table->json('correct_answer_json');
            $table->text('explanation')->nullable();
            $table->integer('xp_reward')->default(10);
            $table->integer('coin_reward')->default(2);
            $table->string('status')->default('active');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('questions');
    }
};
