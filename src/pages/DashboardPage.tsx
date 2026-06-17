import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListChecks, Check, AlertTriangle, Plus } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useTasks } from '../contexts/TaskContext';
import StatCard from '../components/StatCard';
import TaskCard from '../components/TaskCard';
import AddTaskDialog from '../components/AddTaskDialog';

export default function DashboardPage() {
  const { profile } = useAuth();
  const { tasks, stats, addTask, toggleComplete, deleteTask } = useTasks();
  const navigate = useNavigate();
  const [showDialog, setShowDialog] = useState(false);

  const firstName = profile?.name?.split(' ')[0] || 'User';
  const initial = profile?.name?.charAt(0)?.toUpperCase() || 'U';
  const todaysTasks = tasks.filter((t) => !t.completed).slice(0, 5);

  const handleSave = async (title: string, desc: string, priority: string) => {
    await addTask(title, desc, priority, Date.now() + 86400000);
    setShowDialog(false);
  };

  return (
    <div className="min-h-screen bg-bg pb-28 px-5">
      <div className="max-w-2xl mx-auto pt-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-full bg-primary-light flex items-center justify-center shrink-0">
            <span className="text-xl font-bold text-primary">{initial}</span>
          </div>
          <div>
            <h1 className="text-xl font-bold text-text-primary">Hello, {firstName}</h1>
            <p className="text-sm text-text-secondary">
              You have {stats.activeCount} active tasks today
            </p>
          </div>
        </div>

        {/* Stats */}
        <div className="mt-8">
          <p className="text-xs font-bold text-text-secondary tracking-wider mb-4">STATS & OVERVIEW</p>
          <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1">
            <StatCard
              title="ACTIVE"
              subtitle="Tasks to do"
              value={String(stats.activeCount)}
              icon={<ListChecks size={16} />}
              bgColor="#DBEAFE"
              textColor="#1E3A8A"
            />
            <StatCard
              title="COMPLETED"
              subtitle="Well done"
              value={String(stats.completedCount)}
              icon={<Check size={16} />}
              bgColor="#D1FAE5"
              textColor="#064E3B"
            />
            <StatCard
              title="HIGH PRIORITY"
              subtitle="Needs attention"
              value={String(stats.highPriorityCount)}
              icon={<AlertTriangle size={16} />}
              bgColor="#FFE4E6"
              textColor="#9F1239"
            />
          </div>
        </div>

        {/* Today's Tasks */}
        <div className="mt-8">
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs font-bold text-text-secondary tracking-wider">TODAY'S TASKS</p>
            <button
              onClick={() => navigate('/tasks')}
              className="text-sm font-bold text-primary hover:underline"
            >
              See All
            </button>
          </div>

          {todaysTasks.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16">
              <Check size={48} className="text-primary mb-4" />
              <p className="text-base font-semibold text-text-primary">All caught up!</p>
              <p className="text-sm text-text-secondary">Enjoy your free time.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {todaysTasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onToggleComplete={() => toggleComplete(task)}
                  onDelete={() => deleteTask(task.id)}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FAB */}
      <button
        onClick={() => setShowDialog(true)}
        className="fixed bottom-28 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-lg flex items-center justify-center hover:bg-primary/90 transition z-40"
      >
        <Plus size={24} />
      </button>

      <AddTaskDialog open={showDialog} onClose={() => setShowDialog(false)} onSave={handleSave} />
    </div>
  );
}
