import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  sendPasswordResetEmail,
  onAuthStateChanged,
} from 'firebase/auth';
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore';
import { auth, db, USE_MOCK } from './firebase';

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone: string;
  role: string;
  createdAt: number;
}

// In-memory / LocalStorage mock database
const MOCK_USER_KEY = 'taskflow_mock_user';
const MOCK_PROFILE_KEY = 'taskflow_mock_profile';

let mockUser: any = JSON.parse(localStorage.getItem(MOCK_USER_KEY) || 'null');
let mockProfile: UserProfile | null = JSON.parse(localStorage.getItem(MOCK_PROFILE_KEY) || 'null');
const authListeners: ((user: any) => void)[] = [];

const notifyAuthListeners = () => {
  authListeners.forEach((listener) => listener(mockUser));
};

export const authService = {
  login: async (email: string, password: string) => {
    if (USE_MOCK) {
      if (email && password.length >= 6) {
        mockUser = { uid: 'mock_uid_123', email };
        mockProfile = {
          uid: 'mock_uid_123',
          name: email.split('@')[0],
          email,
          phone: '1234567890',
          role: 'user',
          createdAt: Date.now() - 86400000 * 2, // 2 days ago
        };
        localStorage.setItem(MOCK_USER_KEY, JSON.stringify(mockUser));
        localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(mockProfile));
        notifyAuthListeners();
        return { user: mockUser };
      } else {
        throw new Error('Invalid email or password (must be at least 6 characters)');
      }
    } else {
      return signInWithEmailAndPassword(auth, email, password);
    }
  },

  register: async (name: string, email: string, phone: string, password: string) => {
    if (USE_MOCK) {
      if (!name || !email || !password) throw new Error('Missing registration details');
      mockUser = { uid: 'mock_uid_' + Math.random().toString(36).substr(2, 9), email };
      mockProfile = {
        uid: mockUser.uid,
        name,
        email,
        phone,
        role: 'user',
        createdAt: Date.now(),
      };
      localStorage.setItem(MOCK_USER_KEY, JSON.stringify(mockUser));
      localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(mockProfile));
      notifyAuthListeners();
      return { user: mockUser };
    } else {
      const cred = await createUserWithEmailAndPassword(auth, email, password);
      await setDoc(doc(db, 'users', cred.user.uid), {
        uid: cred.user.uid,
        name,
        email,
        phone,
        role: 'user',
        createdAt: Date.now(),
      });
      return cred;
    }
  },

  logout: async () => {
    if (USE_MOCK) {
      mockUser = null;
      mockProfile = null;
      localStorage.removeItem(MOCK_USER_KEY);
      localStorage.removeItem(MOCK_PROFILE_KEY);
      notifyAuthListeners();
    } else {
      await signOut(auth);
    }
  },

  sendPasswordReset: async (email: string) => {
    if (USE_MOCK) {
      if (!email) throw new Error('Email is required');
      return;
    } else {
      await sendPasswordResetEmail(auth, email);
    }
  },

  getUserProfile: async (uid: string): Promise<UserProfile | null> => {
    if (USE_MOCK) {
      return mockProfile;
    } else {
      const snap = await getDoc(doc(db, 'users', uid));
      return snap.exists() ? (snap.data() as UserProfile) : null;
    }
  },

  updateProfile: async (uid: string, name: string, phone: string) => {
    if (USE_MOCK) {
      if (mockProfile && mockProfile.uid === uid) {
        mockProfile.name = name;
        mockProfile.phone = phone;
        localStorage.setItem(MOCK_PROFILE_KEY, JSON.stringify(mockProfile));
      }
    } else {
      await updateDoc(doc(db, 'users', uid), { name, phone });
    }
  },

  onAuthChange: (cb: (user: any) => void) => {
    if (USE_MOCK) {
      authListeners.push(cb);
      // Fire immediately with current mock value
      setTimeout(() => cb(mockUser), 0);
      return () => {
        const idx = authListeners.indexOf(cb);
        if (idx !== -1) authListeners.splice(idx, 1);
      };
    } else {
      return onAuthStateChanged(auth, cb);
    }
  },
};
