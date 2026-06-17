import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  where,
  onSnapshot,
  orderBy,
  type Unsubscribe,
} from 'firebase/firestore';
import { db, USE_MOCK } from './firebase';

export interface Task {
  id: string;
  title: string;
  description: string;
  dueDate: number;
  priority: string;
  completed: boolean;
  userId: string;
  createdAt: number;
}

const TASKS_COL = 'tasks';
const MOCK_TASKS_KEY = 'taskflow_mock_tasks';

// In-memory mock tasks list
let mockTasks: Task[] = JSON.parse(localStorage.getItem(MOCK_TASKS_KEY) || '[]');
const taskListeners: { userId: string; cb: (tasks: Task[]) => void }[] = [];

// Initialize default mock tasks if empty
if (mockTasks.length === 0) {
  mockTasks = [
    {
      id: 'mock_t1',
      title: 'Complete Project Submission',
      description: 'Prepare final code deliverables and submit before deadline',
      dueDate: Date.now() + 86400000 * 2,
      priority: 'high',
      completed: false,
      userId: 'mock_uid_123',
      createdAt: Date.now() - 1000 * 60 * 10,
    },
    {
      id: 'mock_t2',
      title: 'Design Web Landing Page',
      description: 'Draft the light premium typography styling framework',
      dueDate: Date.now() + 86400000,
      priority: 'medium',
      completed: true,
      userId: 'mock_uid_123',
      createdAt: Date.now() - 1000 * 60 * 30,
    },
    {
      id: 'mock_t3',
      title: 'Verify Firebase Integration',
      description: 'Review the authentication flows and state mappings',
      dueDate: Date.now() + 86400000 * 3,
      priority: 'low',
      completed: false,
      userId: 'mock_uid_123',
      createdAt: Date.now() - 1000 * 60 * 60,
    },
  ];
  localStorage.setItem(MOCK_TASKS_KEY, JSON.stringify(mockTasks));
}

const notifyTaskListeners = (userId: string) => {
  const userTasks = mockTasks
    .filter((t) => t.userId === userId)
    .sort((a, b) => b.createdAt - a.createdAt);
  taskListeners.forEach((listener) => {
    if (listener.userId === userId) listener.cb(userTasks);
  });
};

export const taskService = {
  subscribeTasks: (userId: string, cb: (tasks: Task[]) => void): Unsubscribe => {
    if (USE_MOCK) {
      const listener = { userId, cb };
      taskListeners.push(listener);

      // Trigger initial callback
      const userTasks = mockTasks
        .filter((t) => t.userId === userId)
        .sort((a, b) => b.createdAt - a.createdAt);
      setTimeout(() => cb(userTasks), 0);

      return () => {
        const idx = taskListeners.indexOf(listener);
        if (idx !== -1) taskListeners.splice(idx, 1);
      };
    } else {
      const q = query(
        collection(db, TASKS_COL),
        where('userId', '==', userId),
        orderBy('createdAt', 'desc')
      );
      return onSnapshot(q, (snap) => {
        const tasks = snap.docs.map((d) => ({ id: d.id, ...d.data() } as Task));
        cb(tasks);
      });
    }
  },

  addTask: async (
    userId: string,
    title: string,
    description: string,
    priority: string,
    dueDate: number
  ) => {
    if (USE_MOCK) {
      const newTask: Task = {
        id: 'mock_t_' + Math.random().toString(36).substr(2, 9),
        title,
        description,
        priority: priority.toLowerCase(),
        dueDate,
        completed: false,
        userId,
        createdAt: Date.now(),
      };
      mockTasks.push(newTask);
      localStorage.setItem(MOCK_TASKS_KEY, JSON.stringify(mockTasks));
      notifyTaskListeners(userId);
    } else {
      await addDoc(collection(db, TASKS_COL), {
        title,
        description,
        priority: priority.toLowerCase(),
        dueDate,
        completed: false,
        userId,
        createdAt: Date.now(),
      });
    }
  },

  toggleComplete: async (taskId: string, completed: boolean) => {
    if (USE_MOCK) {
      const task = mockTasks.find((t) => t.id === taskId);
      if (task) {
        task.completed = !completed;
        localStorage.setItem(MOCK_TASKS_KEY, JSON.stringify(mockTasks));
        notifyTaskListeners(task.userId);
      }
    } else {
      await updateDoc(doc(db, TASKS_COL, taskId), { completed: !completed });
    }
  },

  deleteTask: async (taskId: string) => {
    if (USE_MOCK) {
      const taskIdx = mockTasks.findIndex((t) => t.id === taskId);
      if (taskIdx !== -1) {
        const userId = mockTasks[taskIdx].userId;
        mockTasks.splice(taskIdx, 1);
        localStorage.setItem(MOCK_TASKS_KEY, JSON.stringify(mockTasks));
        notifyTaskListeners(userId);
      }
    } else {
      await deleteDoc(doc(db, TASKS_COL, taskId));
    }
  },
};
