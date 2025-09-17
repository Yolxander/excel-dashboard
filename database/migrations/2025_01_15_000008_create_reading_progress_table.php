<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reading_progress', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('book_id')->constrained()->onDelete('cascade');
            $table->foreignId('current_stage_id')->nullable()->constrained('stages')->onDelete('set null');
            $table->decimal('progress_percentage', 5, 2)->default(0);
            $table->integer('reading_streak_days')->default(0);
            $table->integer('total_reading_time')->default(0); // in minutes
            $table->timestamp('last_reading_session')->nullable();
            $table->json('reading_goals')->nullable();
            $table->timestamps();

            $table->index(['user_id', 'book_id']);
            $table->index(['user_id', 'last_reading_session']);
            $table->unique(['user_id', 'book_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reading_progress');
    }
};
