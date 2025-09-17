<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('mindset_reminders', function (Blueprint $table) {
            $table->id();
            $table->foreignId('stage_id')->constrained()->onDelete('cascade');
            $table->text('reminder');
            $table->enum('type', ['motivational', 'reflective', 'practical', 'encouraging'])->default('motivational');
            $table->string('key_message')->nullable();
            $table->text('encouragement')->nullable();
            $table->text('action_trigger')->nullable();
            $table->boolean('is_customized')->default(false);
            $table->json('customizations')->nullable();
            $table->timestamps();

            $table->index(['stage_id', 'type']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('mindset_reminders');
    }
};
