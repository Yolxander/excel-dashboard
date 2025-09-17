<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('stages', function (Blueprint $table) {
            $table->id();
            $table->foreignId('book_id')->constrained()->onDelete('cascade');
            $table->string('title');
            $table->text('description')->nullable();
            $table->longText('content')->nullable();
            $table->integer('order');
            $table->string('estimated_time')->nullable();
            $table->json('key_concepts')->nullable();
            $table->json('learning_objectives')->nullable();
            $table->json('key_points')->nullable();
            $table->json('practical_examples')->nullable();
            $table->json('action_items')->nullable();
            $table->text('summary')->nullable();
            $table->boolean('is_unlocked')->default(false);
            $table->boolean('is_completed')->default(false);
            $table->timestamp('completed_at')->nullable();
            $table->timestamps();

            $table->index(['book_id', 'order']);
            $table->index(['book_id', 'is_unlocked']);
            $table->index(['book_id', 'is_completed']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('stages');
    }
};
