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
        Schema::create('student_progress', function (Blueprint $table) {

            $table->id();
            $table->unsignedBigInteger('student_id');
            $table->unsignedBigInteger('world_id');
            $table->unsignedBigInteger('level_id');
            $table->string('status')->default('in_progress');
            $table->integer('score')->default(0);
            $table->integer('accuracy')->default(0);
            $table->integer('xp_earned')->default(0);
            $table->integer('coins_earned')->default(0);
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('student_progress');
    }
};
