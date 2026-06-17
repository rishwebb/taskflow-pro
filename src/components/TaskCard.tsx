import { Check, Trash2 } from 'lucide-react';
import type { Task } from '../services/taskService';

interface TaskCardProps {
  task: Task;
  onToggleComplete: () => void;
  onDelete: () => void;
  onClick?: () => void;
}

const priorityStyles: Record<string, { bg: string; text: string }> = {
  high: { bg: '#FEE2E2', text: '#EF4444' },
  medium: { bg: '#FEF3C7', text: '#F59E0B' },
  low: { bg: '#E2F8E9', text: '#22C55E' },
};

export default function TaskCard({ task, onToggleComplete, onDelete, onClick }: TaskCardProps) {
  const pStyle = priorityStyles[task.priority] || { bg: '#E5E7EB', text: '#6B7280' };

  return (
    <div
      className="flex items-center w-full bg-surface rounded-2xl shadow-[0_2px_8px_rgba(0,0,0,0.06)] px-4 py-3 gap-4 cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      {/* Checkbox */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleComplete();
        }}
        className={`w-[22px] h-[22px] rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
          task.completed
            ? 'bg-success border-success'
            : 'bg-transparent border-border hover:border-primary'
        }`}
      >
        {task.completed && <Check size={14} className="text-white" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <p
          className={`text-sm font-medium truncate ${
            task.completed ? 'text-text-hint line-through' : 'text-text-primary'
          }`}
        >
          {task.title}
        </p>
        {task.description && (
          <p className="text-xs text-text-hint truncate mt-0.5">{task.description}</p>
        )}
      </div>

      {/* Priority badge */}
      <span
        className="text-[10px] font-bold tracking-wide uppercase px-2 py-1 rounded-lg shrink-0"
        style={{ backgroundColor: pStyle.bg, color: pStyle.text }}
      >
        {task.priority}
      </span>

      {/* Delete */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onDelete();
        }}
        className="text-error/70 hover:text-error transition-colors shrink-0"
      >
        <Trash2 size={18} />
      </button>
    </div>
  );
}
