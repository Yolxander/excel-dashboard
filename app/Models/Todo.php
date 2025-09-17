<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Todo extends Model
{
    use HasFactory;

    protected $fillable = [
        'stage_id',
        'title',
        'description',
        'difficulty',
        'estimated_time',
        'category',
        'tips',
        'is_completed',
        'completed_at',
        'user_input',
        'user_response',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'completed_at' => 'datetime',
    ];

    public function stage()
    {
        return $this->belongsTo(Stage::class);
    }
}
