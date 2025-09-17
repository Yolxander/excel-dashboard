<?php

namespace App\Services;

use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;
use App\Models\AIRequest;
use App\Models\Book;
use App\Models\Stage;
use App\Models\Todo;
use App\Models\MindsetReminder;

class PageMasterAIService
{
    private $baseUrl;
    private $apiKey;

    public function __construct()
    {
        $this->baseUrl = config('services.aiml.base_url', 'https://api.aimlapi.com/v1');
        $this->apiKey = config('services.aiml.api_key');
    }

    /**
     * Generate stages for a book
     */
    public function generateStages($bookId, $bookTitle, $bookDescription = null, $targetAudience = null, $learningObjectives = [], $stageCount = 7)
    {
        $startTime = microtime(true);

        try {
            $prompt = $this->buildStageGenerationPrompt($bookTitle, $bookDescription, $targetAudience, $learningObjectives, $stageCount);

            $response = $this->makeAIRequest('generate-stages', $prompt, [
                'book_id' => $bookId,
                'book_title' => $bookTitle,
                'stage_count' => $stageCount
            ]);

            if ($response['success']) {
                $stages = $this->parseStagesResponse($response['content']);

                // Save stages to database
                $this->saveStages($bookId, $stages);

                // Log the request
                $this->logAIRequest('generate-stages', $bookId, $response['success'], microtime(true) - $startTime);

                return [
                    'success' => true,
                    'data' => $stages
                ];
            } else {
                $this->logAIRequest('generate-stages', $bookId, false, microtime(true) - $startTime, $response['error']);
                return [
                    'success' => false,
                    'message' => 'Failed to generate stages: ' . $response['error']
                ];
            }

        } catch (\Exception $e) {
            Log::error('Stage generation error: ' . $e->getMessage());
            $this->logAIRequest('generate-stages', $bookId, false, microtime(true) - $startTime, $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to generate stages: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Generate detailed content for a specific stage
     */
    public function generateStageDetails($stageId, $stageTitle, $stageDescription = null, $bookContext = null, $previousStage = null, $nextStage = null, $contentType = 'comprehensive')
    {
        $startTime = microtime(true);

        try {
            $prompt = $this->buildStageDetailsPrompt($stageTitle, $stageDescription, $bookContext, $previousStage, $nextStage, $contentType);

            $response = $this->makeAIRequest('generate-stage-details', $prompt, [
                'stage_id' => $stageId,
                'stage_title' => $stageTitle,
                'content_type' => $contentType
            ]);

            if ($response['success']) {
                $details = $this->parseStageDetailsResponse($response['content']);

                // Update stage with generated content
                $this->updateStageContent($stageId, $details);

                // Log the request
                $this->logAIRequest('generate-stage-details', $stageId, $response['success'], microtime(true) - $startTime);

                return [
                    'success' => true,
                    'data' => $details
                ];
            } else {
                $this->logAIRequest('generate-stage-details', $stageId, false, microtime(true) - $startTime, $response['error']);
                return [
                    'success' => false,
                    'message' => 'Failed to generate stage details: ' . $response['error']
                ];
            }

        } catch (\Exception $e) {
            Log::error('Stage details generation error: ' . $e->getMessage());
            $this->logAIRequest('generate-stage-details', $stageId, false, microtime(true) - $startTime, $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to generate stage details: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Generate todos for a stage
     */
    public function generateTodos($stageId, $stageContent, $todoCount = 5, $difficultyLevel = 'intermediate', $focusAreas = [])
    {
        $startTime = microtime(true);

        try {
            $prompt = $this->buildTodosPrompt($stageContent, $todoCount, $difficultyLevel, $focusAreas);

            $response = $this->makeAIRequest('generate-todos', $prompt, [
                'stage_id' => $stageId,
                'todo_count' => $todoCount,
                'difficulty_level' => $difficultyLevel
            ]);

            if ($response['success']) {
                $todos = $this->parseTodosResponse($response['content']);

                // Save todos to database
                $this->saveTodos($stageId, $todos);

                // Log the request
                $this->logAIRequest('generate-todos', $stageId, $response['success'], microtime(true) - $startTime);

                return [
                    'success' => true,
                    'data' => $todos
                ];
            } else {
                $this->logAIRequest('generate-todos', $stageId, false, microtime(true) - $startTime, $response['error']);
                return [
                    'success' => false,
                    'message' => 'Failed to generate todos: ' . $response['error']
                ];
            }

        } catch (\Exception $e) {
            Log::error('Todos generation error: ' . $e->getMessage());
            $this->logAIRequest('generate-todos', $stageId, false, microtime(true) - $startTime, $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to generate todos: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Generate mindset reminders
     */
    public function generateMindsetReminder($stageId, $stageContent, $reminderType = 'motivational', $personalContext = null, $currentChallenges = [])
    {
        $startTime = microtime(true);

        try {
            $prompt = $this->buildMindsetReminderPrompt($stageContent, $reminderType, $personalContext, $currentChallenges);

            $response = $this->makeAIRequest('generate-mindset-reminder', $prompt, [
                'stage_id' => $stageId,
                'reminder_type' => $reminderType
            ]);

            if ($response['success']) {
                $reminder = $this->parseMindsetReminderResponse($response['content']);

                // Save reminder to database
                $this->saveMindsetReminder($stageId, $reminder);

                // Log the request
                $this->logAIRequest('generate-mindset-reminder', $stageId, $response['success'], microtime(true) - $startTime);

                return [
                    'success' => true,
                    'data' => $reminder
                ];
            } else {
                $this->logAIRequest('generate-mindset-reminder', $stageId, false, microtime(true) - $startTime, $response['error']);
                return [
                    'success' => false,
                    'message' => 'Failed to generate mindset reminder: ' . $response['error']
                ];
            }

        } catch (\Exception $e) {
            Log::error('Mindset reminder generation error: ' . $e->getMessage());
            $this->logAIRequest('generate-mindset-reminder', $stageId, false, microtime(true) - $startTime, $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to generate mindset reminder: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Analyze a book for content insights
     */
    public function analyzeBook($bookId, $bookContent, $analysisType = 'comprehensive', $targetAudience = null)
    {
        $startTime = microtime(true);

        try {
            $prompt = $this->buildBookAnalysisPrompt($bookContent, $analysisType, $targetAudience);

            $response = $this->makeAIRequest('analyze-book', $prompt, [
                'book_id' => $bookId,
                'analysis_type' => $analysisType
            ]);

            if ($response['success']) {
                $analysis = $this->parseBookAnalysisResponse($response['content']);

                // Save analysis to database
                $this->saveBookAnalysis($bookId, $analysis);

                // Log the request
                $this->logAIRequest('analyze-book', $bookId, $response['success'], microtime(true) - $startTime);

                return [
                    'success' => true,
                    'data' => $analysis
                ];
            } else {
                $this->logAIRequest('analyze-book', $bookId, false, microtime(true) - $startTime, $response['error']);
                return [
                    'success' => false,
                    'message' => 'Failed to analyze book: ' . $response['error']
                ];
            }

        } catch (\Exception $e) {
            Log::error('Book analysis error: ' . $e->getMessage());
            $this->logAIRequest('analyze-book', $bookId, false, microtime(true) - $startTime, $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to analyze book: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Regenerate stage content
     */
    public function regenerateStage($stageId, $regenerationType, $currentContent = null, $userFeedback = null, $preferences = [])
    {
        $startTime = microtime(true);

        try {
            $prompt = $this->buildRegenerationPrompt($regenerationType, $currentContent, $userFeedback, $preferences);

            $response = $this->makeAIRequest('regenerate-stage', $prompt, [
                'stage_id' => $stageId,
                'regeneration_type' => $regenerationType
            ]);

            if ($response['success']) {
                $regeneratedContent = $this->parseRegenerationResponse($response['content'], $regenerationType);

                // Update stage with regenerated content
                $this->updateStageWithRegeneratedContent($stageId, $regeneratedContent, $regenerationType);

                // Log the request
                $this->logAIRequest('regenerate-stage', $stageId, $response['success'], microtime(true) - $startTime);

                return [
                    'success' => true,
                    'data' => $regeneratedContent
                ];
            } else {
                $this->logAIRequest('regenerate-stage', $stageId, false, microtime(true) - $startTime, $response['error']);
                return [
                    'success' => false,
                    'message' => 'Failed to regenerate stage: ' . $response['error']
                ];
            }

        } catch (\Exception $e) {
            Log::error('Stage regeneration error: ' . $e->getMessage());
            $this->logAIRequest('regenerate-stage', $stageId, false, microtime(true) - $startTime, $e->getMessage());
            return [
                'success' => false,
                'message' => 'Failed to regenerate stage: ' . $e->getMessage()
            ];
        }
    }

    /**
     * Make AI API request
     */
    private function makeAIRequest($type, $prompt, $metadata = [])
    {
        try {
            $response = Http::withHeaders([
                'Authorization' => 'Bearer ' . $this->apiKey,
                'Content-Type' => 'application/json',
            ])->timeout(120)->post($this->baseUrl . '/chat/completions', [
                'model' => 'gpt-4o',
                'messages' => [
                    [
                        'role' => 'system',
                        'content' => $this->getSystemPrompt($type)
                    ],
                    [
                        'role' => 'user',
                        'content' => $prompt
                    ]
                ],
                'temperature' => 0.7,
                'max_tokens' => 2000
            ]);

            if ($response->successful()) {
                $result = $response->json();
                $content = $result['choices'][0]['message']['content'] ?? '';

                return [
                    'success' => true,
                    'content' => $content
                ];
            } else {
                return [
                    'success' => false,
                    'error' => 'API request failed: ' . $response->body()
                ];
            }

        } catch (\Exception $e) {
            return [
                'success' => false,
                'error' => $e->getMessage()
            ];
        }
    }

    /**
     * Get system prompt for different AI operations
     */
    private function getSystemPrompt($type)
    {
        $prompts = [
            'generate-stages' => 'You are an expert educational content creator specializing in creating structured learning paths for books. Your task is to break down books into logical, progressive stages that help readers master the content step by step.',
            'generate-stage-details' => 'You are an expert educational content creator specializing in creating detailed, engaging stage content that helps readers understand and apply book concepts effectively.',
            'generate-todos' => 'You are an expert educational content creator specializing in creating actionable, practical todos that help readers apply what they learn from books in real life.',
            'generate-mindset-reminder' => 'You are an expert motivational coach specializing in creating personalized mindset reminders that inspire and encourage readers to continue their learning journey.',
            'analyze-book' => 'You are an expert book analyst specializing in understanding book structure, themes, and creating optimal learning paths for readers.',
            'regenerate-stage' => 'You are an expert educational content creator specializing in improving and regenerating educational content based on user feedback and preferences.'
        ];

        return $prompts[$type] ?? 'You are an expert AI assistant helping with educational content creation.';
    }

    /**
     * Build prompts for different operations
     */
    private function buildStageGenerationPrompt($bookTitle, $bookDescription, $targetAudience, $learningObjectives, $stageCount)
    {
        return "Create a structured learning path for the book '{$bookTitle}'.

Book Description: {$bookDescription}
Target Audience: {$targetAudience}
Learning Objectives: " . implode(', ', $learningObjectives) . "
Number of Stages: {$stageCount}

Please create {$stageCount} progressive stages that break down the book into logical learning units. Each stage should build upon the previous one and lead readers toward mastering the book's key concepts.

Format your response as JSON with the following structure:
{
  \"stages\": [
    {
      \"title\": \"Stage title\",
      \"description\": \"Brief description of what this stage covers\",
      \"order\": 1,
      \"estimated_time\": \"30-45 minutes\",
      \"key_concepts\": [\"concept1\", \"concept2\"],
      \"learning_objectives\": [\"objective1\", \"objective2\"]
    }
  ]
}";
    }

    private function buildStageDetailsPrompt($stageTitle, $stageDescription, $bookContext, $previousStage, $nextStage, $contentType)
    {
        return "Create detailed content for the stage: '{$stageTitle}'

Stage Description: {$stageDescription}
Book Context: {$bookContext}
Previous Stage: {$previousStage}
Next Stage: {$nextStage}
Content Type: {$contentType}

Please create comprehensive, engaging content that helps readers understand and apply the concepts in this stage. Include practical examples, actionable insights, and clear explanations.

Format your response as JSON with the following structure:
{
  \"content\": \"Detailed stage content with explanations, examples, and insights\",
  \"key_points\": [\"point1\", \"point2\", \"point3\"],
  \"practical_examples\": [\"example1\", \"example2\"],
  \"action_items\": [\"action1\", \"action2\"],
  \"summary\": \"Brief summary of the stage\"
}";
    }

    private function buildTodosPrompt($stageContent, $todoCount, $difficultyLevel, $focusAreas)
    {
        return "Create {$todoCount} actionable todos based on this stage content:

Stage Content: {$stageContent}
Difficulty Level: {$difficultyLevel}
Focus Areas: " . implode(', ', $focusAreas) . "

Create practical, actionable todos that help readers apply what they learn from this stage. Make them specific, measurable, and achievable.

Format your response as JSON with the following structure:
{
  \"todos\": [
    {
      \"title\": \"Todo title\",
      \"description\": \"Detailed description of the todo\",
      \"difficulty\": \"beginner/intermediate/advanced\",
      \"estimated_time\": \"15-30 minutes\",
      \"category\": \"practical/reflective/creative\",
      \"tips\": \"Helpful tips for completing this todo\"
    }
  ]
}";
    }

    private function buildMindsetReminderPrompt($stageContent, $reminderType, $personalContext, $currentChallenges)
    {
        return "Create a {$reminderType} mindset reminder based on this stage content:

Stage Content: {$stageContent}
Personal Context: {$personalContext}
Current Challenges: " . implode(', ', $currentChallenges) . "

Create an encouraging, personalized reminder that motivates the reader to continue their learning journey and apply what they've learned.

Format your response as JSON with the following structure:
{
  \"reminder\": \"The motivational reminder text\",
  \"type\": \"{$reminderType}\",
  \"key_message\": \"The main takeaway message\",
  \"encouragement\": \"Specific encouragement for the reader\",
  \"action_trigger\": \"What should prompt the reader to remember this\"
}";
    }

    private function buildBookAnalysisPrompt($bookContent, $analysisType, $targetAudience)
    {
        return "Analyze this book content for educational purposes:

Book Content: {$bookContent}
Analysis Type: {$analysisType}
Target Audience: {$targetAudience}

Provide a comprehensive analysis that helps create an optimal learning experience for readers.

Format your response as JSON with the following structure:
{
  \"summary\": \"Brief summary of the book\",
  \"key_themes\": [\"theme1\", \"theme2\"],
  \"difficulty_level\": \"beginner/intermediate/advanced\",
  \"recommended_stages\": " . ($analysisType === 'comprehensive' ? '7' : '5') . ",
  \"learning_objectives\": [\"objective1\", \"objective2\"],
  \"target_audience_insights\": \"Specific insights for the target audience\",
  \"practical_applications\": [\"application1\", \"application2\"]
}";
    }

    private function buildRegenerationPrompt($regenerationType, $currentContent, $userFeedback, $preferences)
    {
        return "Regenerate content based on the following:

Regeneration Type: {$regenerationType}
Current Content: {$currentContent}
User Feedback: {$userFeedback}
User Preferences: " . json_encode($preferences) . "

Improve and regenerate the content based on the feedback and preferences provided.

Format your response as JSON with the following structure:
{
  \"regenerated_content\": \"The improved content\",
  \"improvements_made\": [\"improvement1\", \"improvement2\"],
  \"reasoning\": \"Explanation of why these changes were made\"
}";
    }

    /**
     * Parse AI responses
     */
    private function parseStagesResponse($content)
    {
        $json = $this->extractJsonFromResponse($content);
        return $json['stages'] ?? [];
    }

    private function parseStageDetailsResponse($content)
    {
        return $this->extractJsonFromResponse($content);
    }

    private function parseTodosResponse($content)
    {
        $json = $this->extractJsonFromResponse($content);
        return $json['todos'] ?? [];
    }

    private function parseMindsetReminderResponse($content)
    {
        return $this->extractJsonFromResponse($content);
    }

    private function parseBookAnalysisResponse($content)
    {
        return $this->extractJsonFromResponse($content);
    }

    private function parseRegenerationResponse($content, $type)
    {
        return $this->extractJsonFromResponse($content);
    }

    private function extractJsonFromResponse($content)
    {
        $jsonStart = strpos($content, '{');
        $jsonEnd = strrpos($content, '}');

        if ($jsonStart !== false && $jsonEnd !== false) {
            $jsonString = substr($content, $jsonStart, $jsonEnd - $jsonStart + 1);
            return json_decode($jsonString, true) ?? [];
        }

        return [];
    }

    /**
     * Database operations
     */
    private function saveStages($bookId, $stages)
    {
        foreach ($stages as $stageData) {
            Stage::create([
                'book_id' => $bookId,
                'title' => $stageData['title'],
                'description' => $stageData['description'],
                'order' => $stageData['order'],
                'estimated_time' => $stageData['estimated_time'],
                'key_concepts' => json_encode($stageData['key_concepts']),
                'learning_objectives' => json_encode($stageData['learning_objectives']),
                'is_unlocked' => $stageData['order'] === 1,
                'is_completed' => false,
            ]);
        }
    }

    private function updateStageContent($stageId, $details)
    {
        Stage::where('id', $stageId)->update([
            'content' => $details['content'],
            'key_points' => json_encode($details['key_points']),
            'practical_examples' => json_encode($details['practical_examples']),
            'action_items' => json_encode($details['action_items']),
            'summary' => $details['summary'],
        ]);
    }

    private function saveTodos($stageId, $todos)
    {
        foreach ($todos as $todoData) {
            Todo::create([
                'stage_id' => $stageId,
                'title' => $todoData['title'],
                'description' => $todoData['description'],
                'difficulty' => $todoData['difficulty'],
                'estimated_time' => $todoData['estimated_time'],
                'category' => $todoData['category'],
                'tips' => $todoData['tips'],
                'is_completed' => false,
            ]);
        }
    }

    private function saveMindsetReminder($stageId, $reminder)
    {
        MindsetReminder::create([
            'stage_id' => $stageId,
            'reminder' => $reminder['reminder'],
            'type' => $reminder['type'],
            'key_message' => $reminder['key_message'],
            'encouragement' => $reminder['encouragement'],
            'action_trigger' => $reminder['action_trigger'],
        ]);
    }

    private function saveBookAnalysis($bookId, $analysis)
    {
        Book::where('id', $bookId)->update([
            'ai_analysis' => json_encode($analysis),
            'analysis_completed_at' => now(),
        ]);
    }

    private function updateStageWithRegeneratedContent($stageId, $content, $type)
    {
        $updateData = [];

        switch ($type) {
            case 'content':
                $updateData['content'] = $content['regenerated_content'];
                break;
            case 'todos':
                // Update todos logic
                break;
            case 'reminder':
                // Update reminder logic
                break;
            case 'all':
                $updateData['content'] = $content['regenerated_content'];
                // Update other fields as needed
                break;
        }

        if (!empty($updateData)) {
            Stage::where('id', $stageId)->update($updateData);
        }
    }

    private function logAIRequest($type, $resourceId, $success, $responseTime, $error = null)
    {
        AIRequest::create([
            'type' => $type,
            'resource_id' => $resourceId,
            'status' => $success ? 'success' : 'error',
            'response_time_ms' => $responseTime * 1000,
            'error_message' => $error,
            'user_id' => auth()->id(),
        ]);
    }
}
