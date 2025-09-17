<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('reflections', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->constrained()->onDelete('cascade');
            $table->foreignId('book_id')->constrained()->onDelete('cascade');
            $table->foreignId('stage_id')->nullable()->constrained()->onDelete('cascade');
            $table->text('content');
            $table->enum('type', ['stage_reflection', 'book_reflection', 'general'])->default('stage_reflection');
            $table->boolean('is_private')->default(true);
            $table->timestamps();

            $table->index(['user_id', 'book_id']);
            $table->index(['user_id', 'stage_id']);
            $table->index(['user_id', 'created_at']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('reflections');
    }
};
