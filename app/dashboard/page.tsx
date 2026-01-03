export default function Dashboard() {
  const stats = [
    { label: 'Total Users', value: '2,543', change: '+12.5%', positive: true },
    { label: 'Revenue', value: '$45,231', change: '+8.2%', positive: true },
    { label: 'Active Projects', value: '18', change: '-2.3%', positive: false },
    { label: 'Completion Rate', value: '94%', change: '+5.1%', positive: true },
  ];

  const recentActivities = [
    { id: 1, user: 'John Doe', action: 'Created new project', time: '2 hours ago' },
    { id: 2, user: 'Jane Smith', action: 'Completed task', time: '4 hours ago' },
    { id: 3, user: 'Mike Johnson', action: 'Updated profile', time: '6 hours ago' },
    { id: 4, user: 'Sarah Williams', action: 'Added comment', time: '8 hours ago' },
  ];

  const projects = [
    { id: 1, name: 'Website Redesign', progress: 75, status: 'In Progress', dueDate: 'Dec 15' },
    { id: 2, name: 'Mobile App', progress: 45, status: 'In Progress', dueDate: 'Jan 20' },
    { id: 3, name: 'Marketing Campaign', progress: 90, status: 'Almost Done', dueDate: 'Dec 5' },
    { id: 4, name: 'API Integration', progress: 30, status: 'Started', dueDate: 'Feb 1' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-zinc-50 to-zinc-100 dark:from-zinc-900 dark:to-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-zinc-900 dark:text-white mb-2">
            Dashboard
          </h1>
          <p className="text-zinc-600 dark:text-zinc-400">
            Welcome back! Here&apos;s what&apos;s happening with your projects.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col">
                <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400 mb-2">
                  {stat.label}
                </span>
                <span className="text-3xl font-bold text-zinc-900 dark:text-white mb-2">
                  {stat.value}
                </span>
                <span
                  className={`text-sm font-medium ${
                    stat.positive
                      ? 'text-green-600 dark:text-green-400'
                      : 'text-red-600 dark:text-red-400'
                  }`}
                >
                  {stat.change}
                </span>
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Projects Section */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700 p-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
                Active Projects
              </h2>
              <div className="space-y-4">
                {projects.map((project) => (
                  <div
                    key={project.id}
                    className="border border-zinc-200 dark:border-zinc-700 rounded-lg p-4 hover:bg-zinc-50 dark:hover:bg-zinc-700/50 transition-colors"
                  >
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="font-semibold text-zinc-900 dark:text-white">
                        {project.name}
                      </h3>
                      <span className="text-xs font-medium text-zinc-600 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-700 px-2 py-1 rounded">
                        {project.status}
                      </span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-zinc-600 dark:text-zinc-400">Progress</span>
                        <span className="font-medium text-zinc-900 dark:text-white">
                          {project.progress}%
                        </span>
                      </div>
                      <div className="w-full bg-zinc-200 dark:bg-zinc-700 rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-blue-600 dark:bg-blue-500 h-full rounded-full transition-all"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                      <div className="text-xs text-zinc-500 dark:text-zinc-500">
                        Due: {project.dueDate}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Recent Activity Section */}
          <div className="lg:col-span-1">
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700 p-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-6">
                Recent Activity
              </h2>
              <div className="space-y-4">
                {recentActivities.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-3">
                    <div className="flex-shrink-0 w-2 h-2 bg-blue-600 dark:bg-blue-500 rounded-full mt-2" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-zinc-900 dark:text-white">
                        {activity.user}
                      </p>
                      <p className="text-sm text-zinc-600 dark:text-zinc-400">
                        {activity.action}
                      </p>
                      <p className="text-xs text-zinc-500 dark:text-zinc-500 mt-1">
                        {activity.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Quick Actions */}
            <div className="bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-200 dark:border-zinc-700 p-6 mt-6">
              <h2 className="text-xl font-bold text-zinc-900 dark:text-white mb-4">
                Quick Actions
              </h2>
              <div className="space-y-2">
                <button className="w-full text-left px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors font-medium">
                  Create New Project
                </button>
                <button className="w-full text-left px-4 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-zinc-900 dark:text-white rounded-lg transition-colors font-medium">
                  Invite Team Member
                </button>
                <button className="w-full text-left px-4 py-3 bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-zinc-900 dark:text-white rounded-lg transition-colors font-medium">
                  View Reports
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
