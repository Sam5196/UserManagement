import { create } from 'zustand';
import { getItem, removeItem, setItem } from './mmkv';

type StoredCredentials = {
  email: string;
  password: string;
  createdAt: number;
};

type Session = {
  email: string;
  isAuthenticated: true;
  createdAt: number;
};

interface AuthState {
  email: string | null;
  isAuthenticated: boolean;
  hydrated: boolean;
  loading: boolean;
  error: string | null;

  hydrateFromCache: () => void;
  clearError: () => void;
  register: (email: string, password: string) => Promise<boolean>;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
}

const REGISTERED_KEY = 'registered_credentials';
const SESSION_KEY = 'auth_session';

export const authStore = create<AuthState>((set, get) => ({
  email: null,
  isAuthenticated: false,
  hydrated: false,
  loading: false,
  error: null,

  hydrateFromCache: () => {
    if (get().hydrated) return;

    const session = getItem<Session>(SESSION_KEY);
    if (session?.isAuthenticated) {
      set({ email: session.email, isAuthenticated: true, hydrated: true });
      return;
    }

    set({ hydrated: true });
  },

  clearError: () => {
    set({ error: null });
  },

  register: async (email, password) => {
    set({ loading: true, error: null });

    const existing = getItem<StoredCredentials>(REGISTERED_KEY);
    if (existing && existing.email.toLowerCase() === email.toLowerCase()) {
      set({ loading: false, error: 'Email already registered.' });
      return false;
    }

    const creds: StoredCredentials = {
      email,
      password,
      createdAt: Date.now(),
    };

    setItem(REGISTERED_KEY, creds);

    set({ loading: false });
    return true;
  },

  login: async (email, password) => {
    set({ loading: true, error: null });

    const creds = getItem<StoredCredentials>(REGISTERED_KEY);
    if (!creds) {
      set({
        loading: false,
        error: 'No account found. Please register first.',
      });
      return false;
    }

    const ok =
      creds.email.toLowerCase() === email.toLowerCase() &&
      creds.password === password;

    if (!ok) {
      set({ loading: false, error: 'Invalid email or password.' });
      return false;
    }

    const session: Session = {
      email: creds.email,
      isAuthenticated: true,
      createdAt: Date.now(),
    };

    setItem(SESSION_KEY, session);
    set({
      email: creds.email,
      isAuthenticated: true,
      loading: false,
      error: null,
      hydrated: true,
    });
    return true;
  },

  logout: () => {
    removeItem(SESSION_KEY);
    set({ email: null, isAuthenticated: false, error: null });
  },
}));

