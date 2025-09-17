<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use App\Models\Book;
use App\Models\Stage;
use App\Models\Todo;
use Illuminate\Support\Facades\Hash;

class TestDataSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Create a test user or find existing one
        $user = User::firstOrCreate(
            ['email' => 'test@example.com'],
            [
                'name' => 'Test User',
                'password' => Hash::make('password'),
                'email_verified_at' => now(),
            ]
        );

        // Create a test book
        $book = Book::create([
            'user_id' => $user->id,
            'title' => 'Atomic Habits',
            'description' => 'A comprehensive guide to building good habits and breaking bad ones by James Clear',
            'author' => 'James Clear',
            'isbn' => '978-0735211292',
            'status' => 'active',
        ]);

        // Create test stages
        $stages = [
            [
                'book_id' => $book->id,
                'title' => 'Understanding Habit Loops',
                'description' => 'Learn about the cue, routine, reward cycle that drives all habits',
                'order' => 1,
                'estimated_time' => '60 minutes',
                'is_unlocked' => true,
            ],
            [
                'book_id' => $book->id,
                'title' => 'Building Positive Habits',
                'description' => 'Master the techniques for creating lasting positive habits',
                'order' => 2,
                'estimated_time' => '90 minutes',
                'is_unlocked' => true,
            ],
            [
                'book_id' => $book->id,
                'title' => 'Breaking Bad Habits',
                'description' => 'Learn how to identify and eliminate negative habits',
                'order' => 3,
                'estimated_time' => '75 minutes',
                'is_unlocked' => true,
            ],
            [
                'book_id' => $book->id,
                'title' => 'Environment Design',
                'description' => 'Shape your environment to support your desired habits',
                'order' => 4,
                'estimated_time' => '45 minutes',
                'is_unlocked' => true,
            ],
            [
                'book_id' => $book->id,
                'title' => 'Habit Stacking',
                'description' => 'Use existing habits as anchors for new ones',
                'order' => 5,
                'estimated_time' => '60 minutes',
                'is_unlocked' => true,
            ],
            [
                'book_id' => $book->id,
                'title' => 'Advanced Strategies',
                'description' => 'Advanced techniques for habit mastery and optimization',
                'order' => 6,
                'estimated_time' => '90 minutes',
                'is_unlocked' => true,
            ],
            [
                'book_id' => $book->id,
                'title' => 'Maintaining Habits Long-term',
                'description' => 'Strategies for keeping habits consistent over time',
                'order' => 7,
                'estimated_time' => '75 minutes',
                'is_unlocked' => true,
            ],
        ];

        foreach ($stages as $stageData) {
            $stage = Stage::create($stageData);

            // Create some test todos for each stage
            $todos = [
                [
                    'stage_id' => $stage->id,
                    'title' => 'Read the chapter content',
                    'description' => 'Carefully read through the chapter material',
                    'difficulty' => 'beginner',
                    'estimated_time' => '30 minutes',
                    'category' => 'practical',
                ],
                [
                    'stage_id' => $stage->id,
                    'title' => 'Complete reflection exercise',
                    'description' => 'Answer the reflection questions at the end of the chapter',
                    'difficulty' => 'intermediate',
                    'estimated_time' => '20 minutes',
                    'category' => 'reflective',
                ],
                [
                    'stage_id' => $stage->id,
                    'title' => 'Practice the techniques',
                    'description' => 'Apply the techniques discussed in your daily life',
                    'difficulty' => 'advanced',
                    'estimated_time' => '45 minutes',
                    'category' => 'practical',
                ],
            ];

            foreach ($todos as $todoData) {
                Todo::create($todoData);
            }
        }

        $this->command->info('Test data created successfully!');
        $this->command->info('Test User: test@example.com / password');
        $this->command->info('Book ID: ' . $book->id);
        $this->command->info('Stage IDs: 1-' . Stage::count());
    }
}
