<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Validator;
use App\Services\PageMasterAIService;

class AIGenerationController extends Controller
{
    protected $aiService;

    public function __construct(PageMasterAIService $aiService)
    {
        $this->aiService = $aiService;
    }

    /**
     * Generate stages for a book
     * POST /api/ai/generate-stages
     */
    public function generateStages(Request $request)
    {
        // Determine if we're working with an existing book or creating a new one
        $isExistingBook = $request->has('book_id') && $request->book_id;

        if ($isExistingBook) {
            // Case 1: Existing book - book_id is required and must exist
            $validator = Validator::make($request->all(), [
                'book_id' => 'required|exists:books,id',
                'book_title' => 'nullable|string|max:255',
                'book_description' => 'nullable|string',
                'target_audience' => 'nullable|string',
                'learning_objectives' => 'nullable|array',
                'stage_count' => 'nullable|integer|min:3|max:15',
            ]);
        } else {
            // Case 2: New book - book_title is required, book_id is not needed
            $validator = Validator::make($request->all(), [
                'book_title' => 'required|string|max:255',
                'book_description' => 'required|string',
                'target_audience' => 'nullable|string',
                'learning_objectives' => 'nullable|array',
                'stage_count' => 'nullable|integer|min:3|max:15',
                'author' => 'nullable|string|max:255',
                'isbn' => 'nullable|string|max:255',
            ]);
        }

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            if ($isExistingBook) {
                // Case 1: Generate stages for existing book
                $book = \App\Models\Book::find($request->book_id);
                $result = $this->aiService->generateStages(
                    $request->book_id,
                    $request->book_title ?: $book->title,
                    $request->book_description ?: $book->description,
                    $request->target_audience,
                    $request->learning_objectives,
                    $request->stage_count ?? 7
                );
            } else {
                // Case 2: Create new book and generate stages
                $book = \App\Models\Book::create([
                    'user_id' => auth()->id(),
                    'title' => $request->book_title,
                    'description' => $request->book_description,
                    'author' => $request->author,
                    'isbn' => $request->isbn,
                    'status' => 'active',
                ]);

                $result = $this->aiService->generateStages(
                    $book->id,
                    $request->book_title,
                    $request->book_description,
                    $request->target_audience,
                    $request->learning_objectives,
                    $request->stage_count ?? 7
                );
            }

            if ($result['success']) {
                return response()->json([
                    'success' => true,
                    'message' => 'Stages generated successfully',
                    'data' => $result['data'],
                    'book_id' => $isExistingBook ? $request->book_id : $book->id,
                    'book_created' => !$isExistingBook
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $result['message']
                ], 500);
            }

        } catch (\Exception $e) {
            Log::error('AI Stage Generation Error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to generate stages: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Generate detailed content for a specific stage
     * POST /api/ai/generate-stage-details
     */
    public function generateStageDetails(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'stage_id' => 'required|exists:stages,id',
            'stage_title' => 'required|string|max:255',
            'stage_description' => 'nullable|string',
            'book_context' => 'nullable|string',
            'previous_stage' => 'nullable|string',
            'next_stage' => 'nullable|string',
            'content_type' => 'nullable|string|in:comprehensive,summary,detailed',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->aiService->generateStageDetails(
                $request->stage_id,
                $request->stage_title,
                $request->stage_description,
                $request->book_context,
                $request->previous_stage,
                $request->next_stage,
                $request->content_type ?? 'comprehensive'
            );

            if ($result['success']) {
                return response()->json([
                    'success' => true,
                    'message' => 'Stage details generated successfully',
                    'data' => $result['data']
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $result['message']
                ], 500);
            }

        } catch (\Exception $e) {
            Log::error('AI Stage Details Generation Error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to generate stage details: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Generate todos for a stage
     * POST /api/ai/generate-todos
     */
    public function generateTodos(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'stage_id' => 'required|exists:stages,id',
            'stage_content' => 'required|string',
            'todo_count' => 'nullable|integer|min:3|max:10',
            'difficulty_level' => 'nullable|string|in:beginner,intermediate,advanced',
            'focus_areas' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->aiService->generateTodos(
                $request->stage_id,
                $request->stage_content,
                $request->todo_count ?? 5,
                $request->difficulty_level ?? 'intermediate',
                $request->focus_areas ?? []
            );

            if ($result['success']) {
                return response()->json([
                    'success' => true,
                    'message' => 'Todos generated successfully',
                    'data' => $result['data']
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $result['message']
                ], 500);
            }

        } catch (\Exception $e) {
            Log::error('AI Todo Generation Error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to generate todos: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Generate mindset reminders
     * POST /api/ai/generate-mindset-reminder
     */
    public function generateMindsetReminder(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'stage_id' => 'required|exists:stages,id',
            'stage_content' => 'required|string',
            'reminder_type' => 'nullable|string|in:motivational,reflective,practical,encouraging',
            'personal_context' => 'nullable|string',
            'current_challenges' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->aiService->generateMindsetReminder(
                $request->stage_id,
                $request->stage_content,
                $request->reminder_type ?? 'motivational',
                $request->personal_context,
                $request->current_challenges ?? []
            );

            if ($result['success']) {
                return response()->json([
                    'success' => true,
                    'message' => 'Mindset reminder generated successfully',
                    'data' => $result['data']
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $result['message']
                ], 500);
            }

        } catch (\Exception $e) {
            Log::error('AI Mindset Reminder Generation Error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to generate mindset reminder: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Analyze a book for content insights
     * POST /api/ai/analyze-book
     */
    public function analyzeBook(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'book_id' => 'required|exists:books,id',
            'book_content' => 'required|string',
            'analysis_type' => 'nullable|string|in:comprehensive,structure,themes,learning_path',
            'target_audience' => 'nullable|string',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->aiService->analyzeBook(
                $request->book_id,
                $request->book_content,
                $request->analysis_type ?? 'comprehensive',
                $request->target_audience
            );

            if ($result['success']) {
                return response()->json([
                    'success' => true,
                    'message' => 'Book analysis completed successfully',
                    'data' => $result['data']
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $result['message']
                ], 500);
            }

        } catch (\Exception $e) {
            Log::error('AI Book Analysis Error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to analyze book: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Regenerate stage content
     * POST /api/ai/regenerate-stage
     */
    public function regenerateStage(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'stage_id' => 'required|exists:stages,id',
            'regeneration_type' => 'required|string|in:content,todos,reminder,all',
            'current_content' => 'nullable|string',
            'user_feedback' => 'nullable|string',
            'preferences' => 'nullable|array',
        ]);

        if ($validator->fails()) {
            return response()->json([
                'success' => false,
                'message' => 'Validation failed',
                'errors' => $validator->errors()
            ], 422);
        }

        try {
            $result = $this->aiService->regenerateStage(
                $request->stage_id,
                $request->regeneration_type,
                $request->current_content,
                $request->user_feedback,
                $request->preferences ?? []
            );

            if ($result['success']) {
                return response()->json([
                    'success' => true,
                    'message' => 'Stage regenerated successfully',
                    'data' => $result['data']
                ]);
            } else {
                return response()->json([
                    'success' => false,
                    'message' => $result['message']
                ], 500);
            }

        } catch (\Exception $e) {
            Log::error('AI Stage Regeneration Error: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to regenerate stage: ' . $e->getMessage()
            ], 500);
        }
    }

    /**
     * Get AI generation statistics for admin dashboard
     */
    public function getGenerationStats()
    {
        try {
            $stats = [
                'total_requests' => \App\Models\AIRequest::count(),
                'requests_today' => \App\Models\AIRequest::whereDate('created_at', today())->count(),
                'requests_this_week' => \App\Models\AIRequest::whereBetween('created_at', [now()->startOfWeek(), now()->endOfWeek()])->count(),
                'requests_this_month' => \App\Models\AIRequest::whereMonth('created_at', now()->month)->count(),
                'success_rate' => $this->calculateSuccessRate(),
                'average_response_time' => $this->calculateAverageResponseTime(),
                'requests_by_type' => $this->getRequestsByType(),
                'requests_by_hour' => $this->getRequestsByHour(),
            ];

            return response()->json([
                'success' => true,
                'data' => $stats
            ]);

        } catch (\Exception $e) {
            Log::error('Error getting AI generation stats: ' . $e->getMessage());
            return response()->json([
                'success' => false,
                'message' => 'Failed to get generation statistics'
            ], 500);
        }
    }

    private function calculateSuccessRate()
    {
        $total = \App\Models\AIRequest::count();
        $successful = \App\Models\AIRequest::where('status', 'success')->count();

        return $total > 0 ? round(($successful / $total) * 100, 2) : 0;
    }

    private function calculateAverageResponseTime()
    {
        $avgTime = \App\Models\AIRequest::whereNotNull('response_time_ms')
            ->avg('response_time_ms');

        return round($avgTime ?? 0, 2);
    }

    private function getRequestsByType()
    {
        return \App\Models\AIRequest::selectRaw('type, COUNT(*) as count')
            ->groupBy('type')
            ->orderBy('count', 'desc')
            ->get();
    }

    private function getRequestsByHour()
    {
        return \App\Models\AIRequest::selectRaw('HOUR(created_at) as hour, COUNT(*) as count')
            ->where('created_at', '>=', now()->subDays(7))
            ->groupBy('hour')
            ->orderBy('hour')
            ->get();
    }
}
