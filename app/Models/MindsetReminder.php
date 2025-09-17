<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class MindsetReminder extends Model
{
    use HasFactory;

    protected $table = 'mindset_reminders';

    protected $fillable = [
        'stage_id',
        'reminder',
        'type',
        'key_message',
        'encouragement',
        'action_trigger',
        'is_customized',
        'customizations',
    ];

    protected $casts = [
        'is_customized' => 'boolean',
        'customizations' => 'array',
    ];

    public function stage()
    {
        return $this->belongsTo(Stage::class);
    }
}
