import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { taskService, type Task } from '../services/taskService';
import { useAuth } from './AuthContext';

interface TaskStats {
  activeCount: number;
  completedCount: number;
  highPriorityCount: number;
}

interface TaskContextValue {
  tasks: Task[];
  stats: TaskStats;
  addTask: (title: string, description: string, priority: string, dueDate: number) => Promise<void>;
  toggleComplete: (task: Task) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
}

const TaskContext = createContext<TaskContextValue | null>(null);

export function TaskProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const [tasks, setTasks] = useState<Task[]>([]);

  useEffect(() => {
    if (!user) {
      setTasks([]);
      return;
    }
    const unsub = taskService.subscribeTasks(user.uid, setTasks);
    return unsub;
  }, [user]);

  const stats: TaskStats = {
    activeCount: tasks.filter((t) => !t.completed).length,
    completedCount: tasks.filter((t) => t.completed).length,
    highPriorityCount: tasks.filter((t) => !t.completed && t.priority === 'high').length,
  };

  const addTask = async (title: string, description: string, priority: string, dueDate: number) => {
    if (!user) return;
    await taskService.addTask(user.uid, title, description, priority, dueDate);
  };

  const toggleComplete = async (task: Task) => {
    await taskService.toggleComplete(task.id, task.completed);
  };

  const deleteTask = async (id: string) => {
    await taskService.deleteTask(id);
  };

  return (
    <TaskContext.Provider value={{ tasks, stats, addTask, toggleComplete, deleteTask }}>
      {children}
    </TaskContext.Provider>
  );
}

export function useTasks() {
  const ctx = useContext(TaskContext);
  if (!ctx) throw new Error('useTasks must be used within TaskProvider');
  return ctx;
}
