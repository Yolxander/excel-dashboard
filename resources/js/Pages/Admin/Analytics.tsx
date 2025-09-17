import React from 'react';
import AdminLayout from '@/Layouts/AdminLayout';
import {
  TrendingUp,
  Users,
  Brain,
  BarChart3,
  Activity,
  Calendar
} from 'lucide-react';

interface AnalyticsProps {
  userGrowth: Array<{
    date: string;
    count: number;
  }>;
  aiUsageTrend: Array<{
    date: string;
    count: number;
  }>;
}

export default function Analytics({ userGrowth, aiUsageTrend }: AnalyticsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric'
    });
  };

  const maxUserGrowth = Math.max(...userGrowth.map(item => item.count));
  const maxAIUsage = Math.max(...aiUsageTrend.map(item => item.count));

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-gray-900">Analytics Dashboard</h2>
          <p className="mt-1 text-gray-600">
            Track user growth and AI usage trends over time
          </p>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Users className="h-6 w-6 text-blue-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Total Users (30 days)
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {userGrowth.reduce((sum, item) => sum + item.count, 0).toLocaleString()}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Brain className="h-6 w-6 text-purple-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      AI Requests (30 days)
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {aiUsageTrend.reduce((sum, item) => sum + item.count, 0).toLocaleString()}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <TrendingUp className="h-6 w-6 text-green-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Peak Daily Users
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {maxUserGrowth.toLocaleString()}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white overflow-hidden shadow rounded-lg">
            <div className="p-5">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <Activity className="h-6 w-6 text-yellow-400" />
                </div>
                <div className="ml-5 w-0 flex-1">
                  <dl>
                    <dt className="text-sm font-medium text-gray-500 truncate">
                      Peak AI Usage
                    </dt>
                    <dd className="text-lg font-medium text-gray-900">
                      {maxAIUsage.toLocaleString()}
                    </dd>
                  </dl>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Growth Chart */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                User Growth (Last 30 Days)
              </h3>
              <div className="space-y-3">
                {userGrowth.slice(-7).map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 w-20">
                      {formatDate(item.date)}
                    </span>
                    <div className="flex-1 mx-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 bg-blue-500 rounded-full"
                          style={{
                            width: `${(item.count / maxUserGrowth) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-900 w-12 text-right">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* AI Usage Trend Chart */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                AI Usage Trend (Last 30 Days)
              </h3>
              <div className="space-y-3">
                {aiUsageTrend.slice(-7).map((item, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <span className="text-sm text-gray-600 w-20">
                      {formatDate(item.date)}
                    </span>
                    <div className="flex-1 mx-4">
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div
                          className="h-2 bg-purple-500 rounded-full"
                          style={{
                            width: `${(item.count / maxAIUsage) * 100}%`
                          }}
                        ></div>
                      </div>
                    </div>
                    <span className="text-sm text-gray-900 w-12 text-right">
                      {item.count}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* User Growth Details */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                User Growth Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Daily Growth</span>
                  <span className="text-sm font-medium text-gray-900">
                    {(userGrowth.reduce((sum, item) => sum + item.count, 0) / userGrowth.length).toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Growth Rate</span>
                  <span className="text-sm font-medium text-green-600">
                    +{(((userGrowth[userGrowth.length - 1]?.count || 0) - (userGrowth[0]?.count || 0)) / (userGrowth[0]?.count || 1) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Most Active Day</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(userGrowth.find(item => item.count === maxUserGrowth)?.date || '')}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* AI Usage Details */}
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                AI Usage Details
              </h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Average Daily Requests</span>
                  <span className="text-sm font-medium text-gray-900">
                    {(aiUsageTrend.reduce((sum, item) => sum + item.count, 0) / aiUsageTrend.length).toFixed(1)}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Usage Growth</span>
                  <span className="text-sm font-medium text-green-600">
                    +{(((aiUsageTrend[aiUsageTrend.length - 1]?.count || 0) - (aiUsageTrend[0]?.count || 0)) / (aiUsageTrend[0]?.count || 1) * 100).toFixed(1)}%
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600">Peak Usage Day</span>
                  <span className="text-sm font-medium text-gray-900">
                    {formatDate(aiUsageTrend.find(item => item.count === maxAIUsage)?.date || '')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="bg-white shadow rounded-lg">
          <div className="px-4 py-5 sm:p-6">
            <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
              Key Performance Indicators
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {userGrowth.length > 0 ? Math.round(userGrowth.reduce((sum, item) => sum + item.count, 0) / userGrowth.length) : 0}
                </div>
                <div className="text-sm text-gray-600">Daily Active Users</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {aiUsageTrend.length > 0 ? Math.round(aiUsageTrend.reduce((sum, item) => sum + item.count, 0) / aiUsageTrend.length) : 0}
                </div>
                <div className="text-sm text-gray-600">Daily AI Requests</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {userGrowth.length > 0 && aiUsageTrend.length > 0
                    ? (aiUsageTrend.reduce((sum, item) => sum + item.count, 0) / userGrowth.reduce((sum, item) => sum + item.count, 0)).toFixed(1)
                    : '0'
                  }
                </div>
                <div className="text-sm text-gray-600">AI Requests per User</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
}
