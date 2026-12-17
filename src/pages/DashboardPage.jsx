import { Link } from 'react-router-dom'
import { CategoryBadge, PriorityBadge, StatusBadge } from '../components/Badges'
import { useTasks } from '../context/contexts'
import { formatDueDate, formatRaisedDateTime } from '../utils/dateFormat'

export function DashboardPage() {
  const { tasks } = useTasks()

  const totalCount = tasks.length
  const raisedCount = tasks.filter((t) => t.status === 'Raised').length
  const pendingCount = tasks.filter((t) => t.status === 'Pending').length
  const closedCount = tasks.filter((t) => t.status === 'Closed').length
  const highPriorityOpen = tasks.filter(
    (t) => t.priority === 'High' && t.status !== 'Closed',
  ).length

  const academicCount = tasks.filter((t) => t.category === 'Academic').length
  const personalCount = tasks.filter((t) => t.category === 'Personal').length

  const upcomingTasks = tasks
    .filter((t) => t.status !== 'Closed')
    .slice()
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
    .slice(0, 4)

  const recentTasks = tasks
    .slice()
    .sort((a, b) => new Date(b.raisedAt) - new Date(a.raisedAt))
    .slice(0, 4)

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Dashboard</h1>
          <p className="page-subtitle">
            Overview of your current workload, deadlines, and completed items.
          </p>
        </div>
        <div className="header-actions">
          <Link to="/add-task" className="btn btn-primary">
            + Add Task
          </Link>
        </div>
      </header>

      <section className="stats-grid" aria-label="Task summary">
        <Link to="/tasks" className="stat-card">
          <span className="stat-label">Total Tasks</span>
          <span className="stat-value">{totalCount}</span>
          <span className="stat-note">All tracked items</span>
        </Link>

        <Link to="/tasks?status=Raised" className="stat-card">
          <span className="stat-label">Raised</span>
          <span className="stat-value">{raisedCount}</span>
          <span className="stat-note">Newly created</span>
        </Link>

        <Link to="/tasks?status=Pending" className="stat-card">
          <span className="stat-label">Pending</span>
          <span className="stat-value">{pendingCount}</span>
          <span className="stat-note">In progress</span>
        </Link>

        <Link to="/completed" className="stat-card">
          <span className="stat-label">Closed</span>
          <span className="stat-value">{closedCount}</span>
          <span className="stat-note">Completed tasks</span>
        </Link>

        <Link to="/tasks?priority=High" className="stat-card stat-card-alert">
          <span className="stat-label">High Priority Open</span>
          <span className="stat-value">{highPriorityOpen}</span>
          <span className="stat-note">Needs attention</span>
        </Link>
      </section>

      <section className="dashboard-columns">
        <div className="panel">
          <div className="panel-header">
            <h2>Upcoming Due Dates</h2>
            <Link to="/tasks" className="text-link">
              View all tasks
            </Link>
          </div>

          {upcomingTasks.length === 0 ? (
            <div className="empty-inline">
              No open tasks right now. Everything is closed.
            </div>
          ) : (
            <ul className="compact-list">
              {upcomingTasks.map((task) => (
                <li key={task.id} className="compact-item">
                  <div className="compact-main">
                    <Link to={`/tasks/${task.id}`} className="compact-title">
                      {task.header}
                    </Link>
                    <div className="compact-meta">
                      <span>Due {formatDueDate(task.dueDate)}</span>
                      <CategoryBadge value={task.category} />
                    </div>
                  </div>
                  <div className="compact-right">
                    <PriorityBadge value={task.priority} />
                    <StatusBadge value={task.status} />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="panel">
          <div className="panel-header">
            <h2>Categories & Recent</h2>
            <Link to="/add-task" className="text-link">
              New task
            </Link>
          </div>

          <div className="category-summary">
            <Link to="/tasks?category=Academic" className="category-box">
              <span className="category-name">Academic</span>
              <span className="category-count">{academicCount} tasks</span>
            </Link>
            <Link to="/tasks?category=Personal" className="category-box">
              <span className="category-name">Personal</span>
              <span className="category-count">{personalCount} tasks</span>
            </Link>
          </div>

          <h3 className="subpanel-heading">Recently Raised</h3>
          {recentTasks.length === 0 ? (
            <div className="empty-inline">No tasks created yet.</div>
          ) : (
            <ul className="compact-list">
              {recentTasks.map((task) => (
                <li key={task.id} className="compact-item">
                  <div className="compact-main">
                    <Link to={`/tasks/${task.id}`} className="compact-title">
                      {task.header}
                    </Link>
                    <div className="compact-meta">
                      <span>Raised {formatRaisedDateTime(task.raisedAt)}</span>
                    </div>
                  </div>
                  <StatusBadge value={task.status} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </div>
  )
}
