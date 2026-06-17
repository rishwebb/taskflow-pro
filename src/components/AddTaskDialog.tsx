import { useState } from 'react';
import { X } from 'lucide-react';

interface AddTaskDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (title: string, description: string, priority: string) => void;
}

export default function AddTaskDialog({ open, onClose, onSave }: AddTaskDialogProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');

  if (!open) return null;

  const handleSave = () => {
    if (!title.trim()) return;
    onSave(title, description, priority);
    setTitle('');
    setDescription('');
    setPriority('Medium');
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-[100] flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="bg-surface rounded-2xl w-full max-w-md p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-text-primary">New Task</h3>
          <button onClick={onClose} className="text-text-hint hover:text-text-primary">
            <X size={20} />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="text-xs font-medium text-text-secondary mb-1 block">Task Title</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter task title"
              className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-text-secondary mb-1 block">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Enter description"
              rows={3}
              className="w-full border border-border rounded-xl px-4 py-3 text-sm bg-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition resize-none"
            />
          </div>

          <div>
            <label className="text-xs font-medium text-text-secondary mb-2 block">Priority</label>
            <div className="flex gap-2">
              {['Low', 'Medium', 'High'].map((level) => (
                <button
                  key={level}
                  onClick={() => setPriority(level)}
                  className={`flex-1 py-2 rounded-lg text-sm font-semibold transition-colors ${
                    priority === level
                      ? 'bg-primary text-white'
                      : 'bg-bg text-text-primary hover:bg-border'
                  }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button onClick={onClose} className="px-4 py-2 text-sm text-text-secondary hover:text-text-primary">
            Cancel
          </button>
          <button
            onClick={handleSave}
            className="px-6 py-2 bg-primary text-white rounded-xl text-sm font-bold hover:bg-primary/90 transition"
          >
            Save Task
          </button>
        </div>
      </div>
    </div>
  );
}
