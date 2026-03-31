import { useState } from 'react';
import { registerUser, loginUser, type AuthResponse } from '@/lib/api';

interface AuthUser {
  id: number;
  username: string;
}

function loadFromStorage(): { user: AuthUser | null; token: string | null } {
  try {
    const token = localStorage.getItem('token');
    const userStr = localStorage.getItem('user');
    const user = userStr ? (JSON.parse(userStr) as AuthUser) : null;
    return { user, token };
  } catch {
    return { user: null, token: null };
  }
}

export function useAuth() {
  const stored = loadFromStorage();
  const [authUser, setAuthUser] = useState<AuthUser | null>(stored.user);
  const [isGuest, setIsGuest] = useState(!stored.user);

  function persistAuth(data: AuthResponse) {
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(data.user));
    setAuthUser(data.user);
    setIsGuest(false);
  }

  async function login(username: string, password: string) {
    const data = await loginUser(username, password);
    persistAuth(data);
  }

  async function register(username: string, password: string) {
    const data = await registerUser(username, password);
    persistAuth(data);
  }

  function loginAsGuest() {
    setIsGuest(true);
    setAuthUser(null);
  }

  function logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setAuthUser(null);
    setIsGuest(false);
  }

  return { authUser, isGuest, login, register, loginAsGuest, logout };
}
