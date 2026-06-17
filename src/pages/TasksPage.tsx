import { useState } from 'react';
import { Search, CheckCircle, Plus } from 'lucide-react';
import { useTasks } from '../contexts/TaskContext';
import TaskCard from '../components/TaskCard';
import AddTaskDialog from '../components/AddTaskDialog';

const filters = ['All', 'Active', 'Completed', 'High Priority'];

export default function TasksPage() {
  const { tasks, addTask, toggleComplete, deleteTask } = useTasks();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All');
  const [showDialog, setShowDialog] = useState(false);

  const filtered = tasks.filter((t) => {
    const matchesSearch =
      t.title.toLowerCase().includes(search.toLowerCase()) ||
      t.description.toLowerCase().includes(search.toLowerCase());
    const matchesFilter =
      filter === 'All'
        ? true
        : filter === 'Active'
        ? !t.completed
        : filter === 'Completed'
        ? t.completed
        : t.priority === 'high' && !t.completed;
    return matchesSearch && matchesFilter;
  });

  const handleSave = async (title: string, desc: string, priority: string) => {
    await addTask(title, desc, priority, Date.now() + 86400000);
    setShowDialog(false);
  };

  return (
    <div className="min-h-screen bg-bg pb-28 px-5">
      <div className="max-w-2xl mx-auto pt-8">
        <h1 className="text-2xl font-bold text-text-primary mb-4">My Tasks</h1>

        {/* Search */}
        <div className="relative mb-4">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="w-full border border-border bg-surface rounded-2xl pl-12 pr-4 py-3.5 text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
          />
        </div>

        {/* Filter chips */}
        <div className="flex gap-2 overflow-x-auto pb-2 mb-5">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-[20px] text-[13px] font-semibold whitespace-nowrap transition-colors ${
                filter === f
                  ? 'bg-primary text-white'
                  : 'bg-surface text-text-secondary hover:bg-border'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Task list */}
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20">
            <CheckCircle size={48} className="text-primary mb-4" />
            <p className="text-base font-semibold text-text-primary">No tasks found</p>
            <p className="text-sm text-text-secondary">Try adjusting your filters</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((task) => (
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
