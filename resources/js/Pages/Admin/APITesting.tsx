import React, { useState } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
  Play,
  Copy,
  Download,
  Upload,
  CheckCircle,
  XCircle,
  Clock,
  Code,
  Send,
  RefreshCw,
  Eye,
  EyeOff,
  Settings,
  Zap,
  Brain,
  BookOpen,
  Target,
  Lightbulb,
  BarChart3
} from 'lucide-react';

interface APIEndpoint {
  id: string;
  name: string;
  method: string;
  path: string;
  description: string;
  icon: React.ElementType;
  sampleRequest: any;
  requiredFields: string[];
}

interface TestResult {
  endpoint: string;
  status: 'pending' | 'success' | 'error';
  response?: any;
  error?: string;
  timestamp: Date;
  duration?: number;
}

export default function APITesting() {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('');
  const [requestBody, setRequestBody] = useState<string>('');
  const [testResults, setTestResults] = useState<TestResult[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showResponse, setShowResponse] = useState<{[key: string]: boolean}>({});

  const apiEndpoints: APIEndpoint[] = [
    {
      id: 'generate-stages-existing',
      name: 'Generate Stages (Existing Book)',
      method: 'POST',
      path: '/api/ai/generate-stages',
      description: 'Generate learning stages for an existing book (provide book_id)',
      icon: BookOpen,
      requiredFields: ['book_id'],
      sampleRequest: {
        book_id: 1,
        learning_objectives: [
          "Understand the science behind habit formation",
          "Learn practical strategies for building positive habits",
          "Master techniques for breaking negative habits",
          "Apply habit stacking and environment design principles"
        ],
        target_audience: "adults_learning_self_improvement",
        stage_count: 7
      }
    },
    {
      id: 'generate-stages-new',
      name: 'Generate Stages (New Book)',
      method: 'POST',
      path: '/api/ai/generate-stages',
      description: 'Create a new book and generate learning stages (no book_id needed)',
      icon: BookOpen,
      requiredFields: ['book_title', 'book_description'],
      sampleRequest: {
        book_title: "The 7 Habits of Highly Effective People",
        book_description: "A powerful lesson in personal change by Stephen Covey, focusing on principles of fairness, integrity, and human dignity",
        author: "Stephen R. Covey",
        isbn: "978-1982137274",
        learning_objectives: [
          "Master the 7 fundamental habits for personal effectiveness",
          "Develop proactive behavior and personal responsibility",
          "Learn to prioritize and manage time effectively",
          "Build strong interpersonal relationships and communication skills"
        ],
        target_audience: "professionals_and_individuals_seeking_personal_growth",
        stage_count: 7
      }
    },
    {
      id: 'generate-stage-details',
      name: 'Generate Stage Details',
      method: 'POST',
      path: '/api/ai/generate-stage-details',
      description: 'Generate detailed content for a specific learning stage',
      icon: Brain,
      requiredFields: ['stage_id', 'stage_title', 'stage_description', 'book_context'],
      sampleRequest: {
        stage_id: 1,
        stage_title: "Understanding Habit Loops",
        stage_description: "Learn about the cue, routine, reward cycle that drives all habits",
        book_context: "Atomic Habits by James Clear",
        previous_stage: "Introduction to Habits",
        next_stage: "Building Positive Habits",
        content_type: "comprehensive"
      }
    },
    {
      id: 'generate-todos',
      name: 'Generate Todos',
      method: 'POST',
      path: '/api/ai/generate-todos',
      description: 'Generate actionable todos for a learning stage',
      icon: Target,
      requiredFields: ['stage_id', 'stage_content'],
      sampleRequest: {
        stage_id: 1,
        stage_content: "Understanding Habit Loops - The cue triggers the routine which provides the reward. This is the foundation of all habit formation.",
        difficulty_level: "beginner",
        todo_count: 5,
        focus_areas: ["practice", "reflection", "application"]
      }
    },
    {
      id: 'generate-mindset-reminder',
      name: 'Generate Mindset Reminder',
      method: 'POST',
      path: '/api/ai/generate-mindset-reminder',
      description: 'Generate motivational reminders and mindset tips',
      icon: Lightbulb,
      requiredFields: ['stage_content'],
      sampleRequest: {
        stage_id: 1,
        stage_content: "Understanding Habit Loops - The cue triggers the routine which provides the reward",
        reminder_type: "motivational",
        personal_context: "User is learning about habit formation and struggling with consistency",
        current_challenges: ["Lack of motivation", "Forgetting to follow through"]
      }
    },
    {
      id: 'analyze-book',
      name: 'Analyze Book',
      method: 'POST',
      path: '/api/ai/analyze-book',
      description: 'Analyze book content and extract key insights',
      icon: BarChart3,
      requiredFields: ['book_id', 'book_content'],
      sampleRequest: {
        book_id: 1,
        book_content: "Atomic Habits by James Clear - A comprehensive guide to building good habits and breaking bad ones. The book covers the science of habit formation, practical strategies for building positive habits, and techniques for breaking negative habits.",
        analysis_type: "comprehensive",
        target_audience: "adults_learning_self_improvement"
      }
    },
    {
      id: 'regenerate-stage',
      name: 'Regenerate Stage',
      method: 'POST',
      path: '/api/ai/regenerate-stage',
      description: 'Regenerate stage content based on user feedback',
      icon: RefreshCw,
      requiredFields: ['stage_id', 'regeneration_type'],
      sampleRequest: {
        stage_id: 1,
        regeneration_type: "content",
        current_content: "Understanding Habit Loops - The cue triggers the routine which provides the reward",
        user_feedback: "Need more practical examples and simpler explanations",
        preferences: {
          style: "conversational",
          level: "beginner",
          focus: "practical_examples"
        }
      }
    }
  ];

  const handleEndpointSelect = (endpointId: string) => {
    const endpoint = apiEndpoints.find(ep => ep.id === endpointId);
    if (endpoint) {
      setSelectedEndpoint(endpointId);
      setRequestBody(JSON.stringify(endpoint.sampleRequest, null, 2));
    }
  };

  const testEndpoint = async () => {
    if (!selectedEndpoint) return;

    const endpoint = apiEndpoints.find(ep => ep.id === selectedEndpoint);
    if (!endpoint) return;

    setIsLoading(true);
    const startTime = Date.now();

    // Add pending result
    const pendingResult: TestResult = {
      endpoint: endpoint.path,
      status: 'pending',
      timestamp: new Date()
    };
    setTestResults(prev => [pendingResult, ...prev]);

    try {
      let requestData;
      try {
        requestData = JSON.parse(requestBody);
      } catch (e) {
        throw new Error('Invalid JSON in request body');
      }

      const response = await fetch(endpoint.path, {
        method: endpoint.method,
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || '',
          'Accept': 'application/json'
        },
        body: JSON.stringify(requestData)
      });

      const endTime = Date.now();
      const duration = endTime - startTime;

      const result: TestResult = {
        endpoint: endpoint.path,
        status: response.ok ? 'success' : 'error',
        response: await response.json(),
        timestamp: new Date(),
        duration
      };

      setTestResults(prev => [result, ...prev.slice(1)]);
    } catch (error: any) {
      const endTime = Date.now();
      const duration = endTime - startTime;

      const result: TestResult = {
        endpoint: endpoint.path,
        status: 'error',
        error: error.message,
        timestamp: new Date(),
        duration
      };

      setTestResults(prev => [result, ...prev.slice(1)]);
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const downloadResults = () => {
    const dataStr = JSON.stringify(testResults, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `api-test-results-${new Date().toISOString().split('T')[0]}.json`;
    link.click();
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'error':
        return <XCircle className="h-5 w-5 text-red-500" />;
      case 'pending':
        return <Clock className="h-5 w-5 text-yellow-500 animate-spin" />;
      default:
        return <Clock className="h-5 w-5 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'error':
        return 'bg-red-50 border-red-200';
      case 'pending':
        return 'bg-yellow-50 border-yellow-200';
      default:
        return 'bg-gray-50 border-gray-200';
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50">
        <div className="space-y-6 p-6">
          {/* Header */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900 mb-2">
                    API Testing Console
                  </h1>
                  <p className="text-gray-600">Test and debug AI endpoints with simulated request bodies</p>
                  <div className="mt-2 p-3 bg-yellow-50 border border-yellow-200 rounded-md">
                    <p className="text-sm text-yellow-800">
                      <strong>Note:</strong> These endpoints require existing database records.
                      Make sure you have books and stages in your database before testing.
                      The sample requests use ID 1 - adjust these IDs based on your actual data.
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={downloadResults}
                    disabled={testResults.length === 0}
                    className="inline-flex items-center px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-200 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Download className="h-4 w-4 mr-2" />
                    Export Results
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Endpoint Selection & Configuration */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Settings className="h-5 w-5 mr-3 text-gray-600" />
                  Endpoint Configuration
                </h3>
              </div>
              <div className="p-6 space-y-6">
                {/* Endpoint Selection */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select API Endpoint
                  </label>
                  <select
                    value={selectedEndpoint}
                    onChange={(e) => handleEndpointSelect(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  >
                    <option value="">Choose an endpoint...</option>
                    {apiEndpoints.map((endpoint) => (
                      <option key={endpoint.id} value={endpoint.id}>
                        {endpoint.method} {endpoint.path} - {endpoint.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Endpoint Info */}
                {selectedEndpoint && (
                  <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                    {(() => {
                      const endpoint = apiEndpoints.find(ep => ep.id === selectedEndpoint);
                      if (!endpoint) return null;
                      const IconComponent = endpoint.icon;
                      return (
                        <div>
                          <div className="flex items-center mb-2">
                            <IconComponent className="h-5 w-5 text-blue-600 mr-2" />
                            <span className="font-medium text-blue-900">{endpoint.name}</span>
                            <span className="ml-2 px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">
                              {endpoint.method}
                            </span>
                          </div>
                          <p className="text-sm text-blue-700 mb-3">{endpoint.description}</p>
                          <div className="text-sm text-blue-600">
                            <strong>Required Fields:</strong> {endpoint.requiredFields.join(', ')}
                          </div>
                        </div>
                      );
                    })()}
                  </div>
                )}

                {/* Request Body */}
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Request Body (JSON)
                    </label>
                    <button
                      onClick={() => copyToClipboard(requestBody)}
                      className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
                    >
                      <Copy className="h-4 w-4 mr-1" />
                      Copy
                    </button>
                  </div>
                  <textarea
                    value={requestBody}
                    onChange={(e) => setRequestBody(e.target.value)}
                    rows={12}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 font-mono text-sm"
                    placeholder="Enter JSON request body..."
                  />
                </div>

                {/* Test Button */}
                <button
                  onClick={testEndpoint}
                  disabled={!selectedEndpoint || !requestBody || isLoading}
                  className="w-full inline-flex items-center justify-center px-4 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <RefreshCw className="h-5 w-5 mr-2 animate-spin" />
                  ) : (
                    <Play className="h-5 w-5 mr-2" />
                  )}
                  {isLoading ? 'Testing...' : 'Test Endpoint'}
                </button>
              </div>
            </div>

            {/* Test Results */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Zap className="h-5 w-5 mr-3 text-gray-600" />
                  Test Results
                </h3>
              </div>
              <div className="p-6">
                {testResults.length === 0 ? (
                  <div className="text-center py-8">
                    <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-500">No test results yet. Run a test to see results here.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {testResults.map((result, index) => (
                      <div key={index} className={`rounded-lg border p-4 ${getStatusColor(result.status)}`}>
                        <div className="flex items-center justify-between mb-3">
                          <div className="flex items-center space-x-3">
                            {getStatusIcon(result.status)}
                            <div>
                              <div className="font-medium text-gray-900">{result.endpoint}</div>
                              <div className="text-sm text-gray-500">
                                {result.timestamp.toLocaleTimeString()}
                                {result.duration && ` • ${result.duration}ms`}
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <button
                              onClick={() => setShowResponse(prev => ({
                                ...prev,
                                [index]: !prev[index]
                              }))}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              {showResponse[index] ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                            <button
                              onClick={() => copyToClipboard(JSON.stringify(result, null, 2))}
                              className="text-gray-500 hover:text-gray-700"
                            >
                              <Copy className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {showResponse[index] && (
                          <div className="mt-3">
                            {result.error ? (
                              <div className="bg-red-50 border border-red-200 rounded-md p-3">
                                <div className="text-sm font-medium text-red-800 mb-1">Error:</div>
                                <div className="text-sm text-red-700">{result.error}</div>
                              </div>
                            ) : (
                              <div className="bg-gray-50 border border-gray-200 rounded-md p-3">
                                <div className="text-sm font-medium text-gray-800 mb-2">Response:</div>
                                <pre className="text-xs text-gray-700 overflow-x-auto">
                                  {JSON.stringify(result.response, null, 2)}
                                </pre>
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
