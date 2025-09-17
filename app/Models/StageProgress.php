<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class StageProgress extends Model
{
    use HasFactory;

    protected $table = 'stage_progress';

    protected $fillable = [
        'user_id',
        'stage_id',
        'is_completed',
        'completion_percentage',
        'time_spent',
        'notes',
        'completed_at',
    ];

    protected $casts = [
        'is_completed' => 'boolean',
        'completed_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function stage()
    {
        return $this->belongsTo(Stage::class);
    }
}
