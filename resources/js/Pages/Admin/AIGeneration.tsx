import React, { useState, useEffect } from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
  Brain,
  Zap,
  Clock,
  CheckCircle,
  XCircle,
  Activity,
  TrendingUp,
  BarChart3,
  RefreshCw,
  Cpu,
  Database,
  Globe,
  Shield,
  Sparkles,
  Target,
  ArrowUpRight,
  ArrowDownRight,
  Play,
  Pause,
  AlertTriangle,
  Server,
  Layers,
  Network
} from 'lucide-react';
import axios from 'axios';

interface AIStats {
  total_requests: number;
  requests_today: number;
  requests_this_week: number;
  requests_this_month: number;
  success_rate: number;
  average_response_time: number;
  requests_by_type: Array<{
    type: string;
    count: number;
  }>;
  requests_by_hour: Array<{
    hour: number;
    count: number;
  }>;
}

export default function AIGeneration() {
  const [stats, setStats] = useState<AIStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAutoRefresh, setIsAutoRefresh] = useState(false);

  useEffect(() => {
    fetchAIStats();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoRefresh) {
      interval = setInterval(fetchAIStats, 30000); // Refresh every 30 seconds
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isAutoRefresh]);

  const fetchAIStats = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/admin/ai-stats');
      setStats(response.data.data);
    } catch (error) {
      console.error('Error fetching AI stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatType = (type: string) => {
    return type.split('-').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  const getHourLabel = (hour: number) => {
    const period = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour === 0 ? 12 : hour > 12 ? hour - 12 : hour;
    return `${displayHour}:00 ${period}`;
  };

  if (loading) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 flex items-center justify-center">
          <div className="text-center">
            <div className="relative">
              <div className="w-16 h-16 border-4 border-orange-200 border-t-orange-500 rounded-full animate-spin mx-auto mb-4"></div>
              <Brain className="h-8 w-8 text-orange-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading AI Intelligence</h3>
            <p className="text-gray-600">Initializing neural networks and processing data...</p>
          </div>
        </div>
      </AdminLayout>
    );
  }

  if (!stats) {
    return (
      <AdminLayout>
        <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-amber-50 flex items-center justify-center">
          <div className="text-center">
            <div className="bg-red-100 rounded-full p-4 w-20 h-20 mx-auto mb-4 flex items-center justify-center">
              <AlertTriangle className="h-10 w-10 text-red-600" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">AI System Offline</h3>
            <p className="text-gray-600 mb-4">Unable to connect to AI processing units.</p>
            <button
              onClick={fetchAIStats}
              className="inline-flex items-center px-4 py-2 bg-orange-500 text-white rounded-lg hover:bg-orange-600 transition-colors"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Retry Connection
            </button>
          </div>
        </div>
      </AdminLayout>
    );
  }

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
                    AI Generation Command Center
                  </h1>
                  <p className="text-gray-600">Real-time AI processing monitoring and analytics</p>
                </div>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setIsAutoRefresh(!isAutoRefresh)}
                    className={`inline-flex items-center px-4 py-2 rounded-md border transition-all duration-200 ${
                      isAutoRefresh
                        ? 'bg-green-100 border-green-300 text-green-700 hover:bg-green-200'
                        : 'bg-gray-100 border-gray-300 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {isAutoRefresh ? <Pause className="h-4 w-4 mr-2" /> : <Play className="h-4 w-4 mr-2" />}
                    {isAutoRefresh ? 'Auto-Refresh ON' : 'Auto-Refresh OFF'}
                  </button>
                  <button
                    onClick={fetchAIStats}
                    className="inline-flex items-center px-4 py-2 bg-gray-100 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-200 transition-all duration-200"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Data
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* AI Performance Matrix */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h2 className="text-xl font-semibold text-gray-900 flex items-center">
                <Brain className="h-6 w-6 mr-3 text-gray-600" />
                AI Performance Matrix
              </h2>
            </div>
            <div className="p-6">
              {/* Core Metrics Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-blue-100 rounded-lg p-3">
                      <Brain className="h-6 w-6 text-blue-600" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-gray-900">{stats.total_requests.toLocaleString()}</div>
                      <div className="text-gray-600 text-sm">Total Requests</div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span>All time processing</span>
                  </div>
                </div>

                <div className="bg-white rounded-lg p-6 border border-gray-200">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-green-100 rounded-lg p-3">
                      <CheckCircle className="h-6 w-6 text-green-600" />
                    </div>
                    <div className="text-right">
                      <div className="text-2xl font-semibold text-gray-900">{stats.success_rate}%</div>
                      <div className="text-gray-600 text-sm">Success Rate</div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600">
                    <Activity className="h-4 w-4 mr-1" />
                    <span>Reliability score</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-amber-50 to-yellow-50 rounded-xl p-6 border border-amber-200 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-amber-500 rounded-lg p-3">
                      <Clock className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{stats.average_response_time}ms</div>
                      <div className="text-amber-600 text-sm">Avg Response</div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-orange-600">
                    <Zap className="h-4 w-4 mr-1" />
                    <span>Speed performance</span>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-6 border border-orange-200 backdrop-blur-sm">
                  <div className="flex items-center justify-between mb-4">
                    <div className="bg-orange-500 rounded-lg p-3">
                      <Activity className="h-6 w-6 text-white" />
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold text-gray-900">{stats.requests_today.toLocaleString()}</div>
                      <div className="text-orange-600 text-sm">Today's Load</div>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-orange-600">
                    <TrendingUp className="h-4 w-4 mr-1" />
                    <span>Current activity</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* AI Usage Patterns */}
                <div className="bg-orange-50/80 rounded-xl p-6 border border-orange-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                    <BarChart3 className="h-5 w-5 text-orange-600 mr-3" />
                    AI Usage Patterns
                  </h4>
                  <div className="space-y-4">
                    {stats.requests_by_type.map((type, index) => {
                      const percentage = ((type.count / stats.total_requests) * 100).toFixed(1);
                      const colors = [
                        'from-orange-400 to-amber-500',
                        'from-yellow-400 to-orange-500',
                        'from-amber-400 to-yellow-500',
                        'from-orange-500 to-red-500',
                        'from-yellow-500 to-amber-600'
                      ];
                      return (
                        <div key={index} className="bg-white/80 rounded-lg p-4 border border-orange-100">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${colors[index % colors.length]}`}></div>
                              <span className="font-medium text-gray-900">{formatType(type.type)}</span>
                            </div>
                            <div className="text-lg font-bold text-gray-900">{type.count.toLocaleString()}</div>
                          </div>
                          <div className="flex items-center space-x-3">
                            <div className="flex-1 bg-orange-100 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full bg-gradient-to-r ${colors[index % colors.length]}`}
                                style={{ width: `${percentage}%` }}
                              ></div>
                            </div>
                            <span className="text-sm text-orange-600">{percentage}%</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Temporal Analysis */}
                <div className="bg-amber-50/80 rounded-xl p-6 border border-amber-200">
                  <h4 className="text-lg font-bold text-gray-900 mb-6 flex items-center">
                    <Clock className="h-5 w-5 text-amber-600 mr-3" />
                    Temporal Analysis
                  </h4>
                  <div className="space-y-4">
                    {/* Time Period Stats */}
                    <div className="grid grid-cols-2 gap-4 mb-6">
                      <div className="bg-white/80 rounded-lg p-4 border border-orange-100 text-center">
                        <div className="text-2xl font-bold text-gray-900">{stats.requests_this_week.toLocaleString()}</div>
                        <div className="text-orange-600 text-sm">This Week</div>
                      </div>
                      <div className="bg-white/80 rounded-lg p-4 border border-orange-100 text-center">
                        <div className="text-2xl font-bold text-gray-900">{stats.requests_this_month.toLocaleString()}</div>
                        <div className="text-orange-600 text-sm">This Month</div>
                      </div>
                    </div>

                    {/* Hourly Distribution */}
                    <div>
                      <h5 className="text-sm font-medium text-orange-600 mb-3">Hourly Distribution (Last 7 Days)</h5>
                      <div className="space-y-2">
                        {stats.requests_by_hour.map((hour, index) => (
                          <div key={index} className="flex items-center">
                            <div className="w-16 text-xs text-gray-600">
                              {getHourLabel(hour.hour)}
                            </div>
                            <div className="flex-1 mx-3">
                              <div className="w-full bg-orange-100 rounded-full h-2">
                                <div
                                  className="h-2 bg-gradient-to-r from-orange-400 to-amber-500 rounded-full transition-all duration-500"
                                  style={{
                                    width: `${(hour.count / Math.max(...stats.requests_by_hour.map(h => h.count))) * 100}%`
                                  }}
                                ></div>
                              </div>
                            </div>
                            <div className="w-8 text-xs font-medium text-gray-900 text-right">
                              {hour.count}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* AI Endpoints Arsenal */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
            <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
              <h3 className="text-xl font-semibold text-gray-900 flex items-center">
                <Zap className="h-6 w-6 mr-3 text-gray-600" />
                AI Endpoints Arsenal
              </h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { endpoint: 'POST /api/ai/generate-stages', description: 'Generate learning stages for a book', method: 'POST', color: 'from-orange-400 to-amber-500' },
                  { endpoint: 'POST /api/ai/generate-stage-details', description: 'Generate detailed content for a stage', method: 'POST', color: 'from-yellow-400 to-orange-500' },
                  { endpoint: 'POST /api/ai/generate-todos', description: 'Generate actionable todos for a stage', method: 'POST', color: 'from-amber-400 to-yellow-500' },
                  { endpoint: 'POST /api/ai/generate-mindset-reminder', description: 'Generate motivational reminders', method: 'POST', color: 'from-orange-500 to-red-500' },
                  { endpoint: 'POST /api/ai/analyze-book', description: 'Analyze book content for insights', method: 'POST', color: 'from-yellow-500 to-amber-600' },
                  { endpoint: 'POST /api/ai/regenerate-stage', description: 'Regenerate stage content based on feedback', method: 'POST', color: 'from-orange-600 to-red-600' }
                ].map((endpoint, index) => (
                  <div key={index} className="bg-white rounded-lg p-6 border border-gray-200 hover:border-gray-300 transition-all duration-200 group">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold bg-gray-100 text-gray-700">
                          {endpoint.method}
                        </span>
                        <div className="h-2 w-2 rounded-full bg-gray-400"></div>
                      </div>
                      <Zap className="h-5 w-5 text-gray-400 group-hover:text-gray-600 transition-colors" />
                    </div>
                    <code className="text-sm font-mono text-gray-900 block mb-3 break-all">{endpoint.endpoint}</code>
                    <p className="text-sm text-gray-600">{endpoint.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
