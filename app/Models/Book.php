<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Book extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'title',
        'author',
        'description',
        'isbn',
        'cover_image',
        'status',
        'ai_analysis',
        'analysis_completed_at',
    ];

    protected $casts = [
        'ai_analysis' => 'array',
        'analysis_completed_at' => 'datetime',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function stages()
    {
        return $this->hasMany(Stage::class);
    }

    public function reflections()
    {
        return $this->hasMany(Reflection::class);
    }

    public function quotes()
    {
        return $this->hasMany(Quote::class);
    }

    public function readingProgress()
    {
        return $this->hasMany(ReadingProgress::class);
    }
}
