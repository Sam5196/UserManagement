import { create } from 'zustand';
import axios from 'axios';
import { getItem, setItem } from './mmkv';

export interface User {
  id: number;
  email: string;
  first_name: string;
  last_name: string;
  avatar: string;
}

interface UserState {
  users: User[];
  page: number;
  totalPages: number;
  loading: boolean;
  error: string | null;
  hydrated: boolean;

  fetchUsers: (page?: number) => Promise<void>;
  loadMore: () => void;
  addUser: (user: Omit<User, 'id'>) => void;
  updateUser: (user: User) => void;
  deleteUser: (id: number) => void;
  hydrateFromCache: () => void;
}

const FALLBACK_USERS: User[] = [
  {
    id: 1,
    email: 'sara.miles@example.com',
    first_name: 'Sara',
    last_name: 'Miles',
    avatar: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg',
  },
  {
    id: 2,
    email: 'david.lee@example.com',
    first_name: 'David',
    last_name: 'Lee',
    avatar: 'https://images.pexels.com/photos/2379005/pexels-photo-2379005.jpeg',
  },
  {
    id: 3,
    email: 'emma.watson@example.com',
    first_name: 'Emma',
    last_name: 'Watson',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
  },
];

type UsersCache = {
  users: User[];
  page: number;
  totalPages: number;
};

const USERS_CACHE_KEY = 'users_cache_v1';

export const userStore = create<UserState>((set, get) => ({
  users: [],
  page: 1,
  totalPages: 1,
  loading: false,
  error: null,
  hydrated: false,

  fetchUsers: async (page = 1) => {
    try {
      set({ loading: true, error: null });

      const limit = 10;
      const skip = (page - 1) * limit;
      const res = await axios.get(
        `https://dummyjson.com/users?limit=${limit}&skip=${skip}`,
      );

      const apiUsers = res.data.users || [];
      const mappedUsers: User[] = apiUsers.map((u: any) => ({
        id: u.id,
        email: u.email,
        first_name: u.firstName,
        last_name: u.lastName,
        avatar: u.image,
      }));

      const current = get().users;
      const nextUsers = page === 1 ? mappedUsers : [...current, ...mappedUsers];
      const totalPages = Math.ceil(res.data.total / limit);

      set({
        users: nextUsers,
        page,
        totalPages,
        loading: false,
      });

      setItem(USERS_CACHE_KEY, {
        users: nextUsers,
        page,
        totalPages,
      } satisfies UsersCache);
    } catch (err: any) {
      const message =
        err?.response?.data?.error ||
        err?.message ||
        'Something went wrong while fetching users';

      const cached = getItem<UsersCache>(USERS_CACHE_KEY);
      if (cached?.users?.length) {
        set({
          users: cached.users,
          page: cached.page ?? 1,
          totalPages: cached.totalPages ?? 1,
          loading: false,
          error: 'Network error. Showing cached users.',
        });
        return;
      }

      set({
        users: FALLBACK_USERS,
        page: 1,
        totalPages: 1,
        loading: false,
        error: message,
      });
    }
  },

  loadMore: () => {
    const { page, totalPages, loading, fetchUsers } = get();

    if (page < totalPages && !loading) {
      fetchUsers(page + 1);
    }
  },

  addUser: user => {
    const newUser: User = {
      ...user,
      id: Date.now(),
    };

    const nextUsers = [newUser, ...get().users];
    set({ users: nextUsers });

    setItem(USERS_CACHE_KEY, {
      users: nextUsers,
      page: get().page,
      totalPages: get().totalPages,
    } satisfies UsersCache);
  },

  updateUser: updatedUser => {
    const nextUsers = get().users.map(user =>
      user.id === updatedUser.id ? updatedUser : user,
    );
    set({ users: nextUsers });

    setItem(USERS_CACHE_KEY, {
      users: nextUsers,
      page: get().page,
      totalPages: get().totalPages,
    } satisfies UsersCache);
  },

  deleteUser: id => {
    const nextUsers = get().users.filter(user => user.id !== id);
    set({ users: nextUsers });

    setItem(USERS_CACHE_KEY, {
      users: nextUsers,
      page: get().page,
      totalPages: get().totalPages,
    } satisfies UsersCache);
  },

  hydrateFromCache: () => {
    if (get().hydrated) return;

    const cached = getItem<UsersCache>(USERS_CACHE_KEY);
    if (cached?.users?.length) {
      set({
        users: cached.users,
        page: cached.page ?? 1,
        totalPages: cached.totalPages ?? 1,
      });
    }

    set({ hydrated: true });
  },
}));
