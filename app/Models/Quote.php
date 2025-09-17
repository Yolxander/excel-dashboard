<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Quote extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'book_id',
        'stage_id',
        'quote_text',
        'author',
        'page_number',
        'notes',
        'tags',
        'is_favorite',
    ];

    protected $casts = [
        'tags' => 'array',
        'is_favorite' => 'boolean',
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function book()
    {
        return $this->belongsTo(Book::class);
    }

    public function stage()
    {
        return $this->belongsTo(Stage::class);
    }
}
