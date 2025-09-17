<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Stage extends Model
{
    use HasFactory;

    protected $fillable = [
        'book_id',
        'title',
        'description',
        'content',
        'order',
        'estimated_time',
        'key_concepts',
        'learning_objectives',
        'key_points',
        'practical_examples',
        'action_items',
        'summary',
        'is_unlocked',
        'is_completed',
        'completed_at',
    ];

    protected $casts = [
        'key_concepts' => 'array',
        'learning_objectives' => 'array',
        'key_points' => 'array',
        'practical_examples' => 'array',
        'action_items' => 'array',
        'is_unlocked' => 'boolean',
        'is_completed' => 'boolean',
        'completed_at' => 'datetime',
    ];

    public function book()
    {
        return $this->belongsTo(Book::class);
    }

    public function todos()
    {
        return $this->hasMany(Todo::class);
    }

    public function mindsetReminders()
    {
        return $this->hasMany(MindsetReminder::class);
    }

    public function stageProgress()
    {
        return $this->hasMany(StageProgress::class);
    }
}
