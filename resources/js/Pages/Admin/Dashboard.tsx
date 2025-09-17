import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
  Users,
  BookOpen,
  Brain,
  Zap,
  Activity,
  TrendingUp,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  Sparkles,
  Target,
  Globe,
  Shield,
  Database,
  Cpu
} from 'lucide-react';

interface DashboardProps {
  stats: {
    totalUsers: number;
    totalBooks: number;
    totalStages: number;
    totalTodos: number;
    aiRequestsToday: number;
    aiRequestsThisWeek: number;
    aiRequestsThisMonth: number;
  };
  recentAIRequests: Array<{
    id: number;
    type: string;
    status: string;
    created_at: string;
    user: {
      name: string;
    };
  }>;
  aiUsageStats: Array<{
    type: string;
    count: number;
  }>;
}

export default function Dashboard({ stats, recentAIRequests, aiUsageStats }: DashboardProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'error':
        return <XCircle className="h-4 w-4 text-red-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <AlertCircle className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const formatType = (type: string) => {
    return type.split('-').map(word =>
      word.charAt(0).toUpperCase() + word.slice(1)
    ).join(' ');
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-50">
        <div className="space-y-6 p-6">
          {/* Hero Section */}
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="px-6 py-8">
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-3xl font-semibold text-gray-900 mb-2">
                    Page Master Dashboard
                  </h1>
                  <p className="text-gray-600">Analytics and AI performance monitoring</p>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="bg-gray-50 rounded-md p-4 border border-gray-200">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-gray-700 text-sm font-medium">System Online</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Core Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Users Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-amber-100 rounded-lg p-3">
                    <Users className="h-6 w-6 text-amber-600" />
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="text-xs font-medium">+12%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-semibold text-gray-900">{stats.totalUsers.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Active Users</div>
                  <div className="text-xs text-gray-500">Learning and growing</div>
                </div>
              </div>
            </div>

            {/* Books Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-blue-100 rounded-lg p-3">
                    <BookOpen className="h-6 w-6 text-blue-600" />
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="text-xs font-medium">+8%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-semibold text-gray-900">{stats.totalBooks.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Books Added</div>
                  <div className="text-xs text-gray-500">Knowledge base growing</div>
                </div>
              </div>
            </div>

            {/* AI Requests Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-purple-100 rounded-lg p-3">
                    <Brain className="h-6 w-6 text-purple-600" />
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <ArrowUpRight className="h-4 w-4" />
                    <span className="text-xs font-medium">+24%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-semibold text-gray-900">{stats.aiRequestsToday.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">AI Requests Today</div>
                  <div className="text-xs text-gray-500">Processing intelligence</div>
                </div>
              </div>
            </div>

            {/* System Health Card */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 hover:shadow-md transition-shadow duration-200">
              <div className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="bg-green-100 rounded-lg p-3">
                    <Zap className="h-6 w-6 text-green-600" />
                  </div>
                  <div className="flex items-center space-x-1 text-green-600">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-xs font-medium">99.9%</span>
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="text-2xl font-semibold text-gray-900">{stats.aiRequestsThisWeek.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Requests This Week</div>
                  <div className="text-xs text-gray-500">System performance</div>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* AI Performance Chart */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <BarChart3 className="h-5 w-5 mr-3 text-gray-600" />
                  AI Usage Analytics
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {aiUsageStats.map((stat, index) => {
                    const percentage = ((stat.count / Math.max(...aiUsageStats.map(s => s.count))) * 100);
                    const colors = [
                      'from-blue-400 to-blue-500',
                      'from-purple-400 to-purple-500',
                      'from-green-400 to-green-500',
                      'from-amber-400 to-amber-500',
                      'from-gray-400 to-gray-500'
                    ];
                    return (
                      <div key={index} className="group">
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex items-center space-x-3">
                            <div className={`h-3 w-3 rounded-full bg-gradient-to-r ${colors[index % colors.length]}`}></div>
                            <span className="font-medium text-gray-900">{formatType(stat.type)}</span>
                          </div>
                          <div className="text-lg font-bold text-gray-900">{stat.count.toLocaleString()}</div>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2 overflow-hidden">
                          <div
                            className={`h-2 rounded-full bg-gradient-to-r ${colors[index % colors.length]} transition-all duration-1000 ease-out`}
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Real-time Activity Feed */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900 flex items-center">
                  <Activity className="h-5 w-5 mr-3 text-gray-600" />
                  Live Activity Feed
                </h3>
              </div>
              <div className="p-6">
                <div className="space-y-4">
                  {recentAIRequests.map((request, index) => (
                    <div key={request.id} className="group flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors duration-200">
                      <div className="flex items-center space-x-4">
                        <div className={`p-2 rounded-lg ${request.status === 'completed' ? 'bg-green-100' : request.status === 'failed' ? 'bg-red-100' : 'bg-yellow-100'}`}>
                          {getStatusIcon(request.status)}
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">{formatType(request.type)}</div>
                          <div className="text-sm text-gray-600">by {request.user.name}</div>
                        </div>
                      </div>
                      <div className="flex items-center space-x-3">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {request.status}
                        </span>
                        <span className="text-xs text-gray-500">
                          {new Date(request.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* System Status Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl shadow-lg border border-orange-100 p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-orange-400 to-amber-500 rounded-xl p-3">
                  <Target className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stats.totalStages.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Learning Stages</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-orange-100 p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-yellow-400 to-orange-500 rounded-xl p-3">
                  <CheckCircle className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stats.totalTodos.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Action Items</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-2xl shadow-lg border border-orange-100 p-6">
              <div className="flex items-center space-x-4">
                <div className="bg-gradient-to-br from-amber-400 to-yellow-500 rounded-xl p-3">
                  <TrendingUp className="h-6 w-6 text-white" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-gray-900">{stats.aiRequestsThisMonth.toLocaleString()}</div>
                  <div className="text-sm text-gray-600">Monthly Requests</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
