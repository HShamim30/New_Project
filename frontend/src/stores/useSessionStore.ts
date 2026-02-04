import { create } from 'zustand';

type SessionState = {
  accessToken?: string;
  setAccessToken: (token?: string) => void;
};

export const useSessionStore = create<SessionState>((set) => ({
  accessToken: undefined,
  setAccessToken: (token) => set({ accessToken: token })
}));
