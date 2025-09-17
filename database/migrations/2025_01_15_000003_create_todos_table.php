<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('todos', function (Blueprint $table) {
            $table->id();
            $table->foreignId('stage_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description');
            $table->enum('difficulty', ['beginner', 'intermediate', 'advanced'])->default('intermediate');
            $table->string('estimated_time')->nullable();
            $table->enum('category', ['practical', 'reflective', 'creative'])->default('practical');
            $table->text('tips')->nullable();
            $table->boolean('is_completed')->default(false);
            $table->timestamp('completed_at')->nullable();
            $table->text('user_input')->nullable();
            $table->text('user_response')->nullable();
            $table->timestamps();

            $table->index(['stage_id', 'is_completed']);
            $table->index(['stage_id', 'difficulty']);
            $table->index(['stage_id', 'category']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('todos');
    }
};
