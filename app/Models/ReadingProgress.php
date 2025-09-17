<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class ReadingProgress extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'book_id',
        'current_stage_id',
        'progress_percentage',
        'reading_streak_days',
        'total_reading_time',
        'last_reading_session',
        'reading_goals',
    ];

    protected $casts = [
        'last_reading_session' => 'datetime',
        'reading_goals' => 'array',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function book()
    {
        return $this->belongsTo(Book::class);
    }

    public function currentStage()
    {
        return $this->belongsTo(Stage::class, 'current_stage_id');
    }
}
