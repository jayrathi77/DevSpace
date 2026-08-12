import type { User } from '@/types'
import { currentUser } from '@/data/dummyData'

/**
 * authApi — authentication contract.
 *
 * FUTURE BACKEND: these functions will call
 *   POST /api/auth/login
 *   POST /api/auth/register
 *   POST /api/auth/logout
 *   GET  /api/auth/me
 *
 * For now they return typed dummy data so the UI can be built
 * without a server. Components do not care where the data comes from.
 */

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterPayload {
  name: string
  email: string
  password: string
}

export interface AuthResponse {
  user: User
  token: string
}

export function login(_credentials: LoginCredentials): Promise<AuthResponse> {
  // TODO: replace with real API call in the backend phase.
  return Promise.resolve({ user: currentUser, token: 'demo-jwt-token' })
}

export function register(_payload: RegisterPayload): Promise<AuthResponse> {
  // TODO: replace with real API call in the backend phase.
  return Promise.resolve({ user: currentUser, token: 'demo-jwt-token' })
}

export function logout(): Promise<void> {
  // TODO: replace with real API call in the backend phase.
  return Promise.resolve()
}

export function getCurrentUser(): Promise<User> {
  // TODO: replace with `GET /api/auth/me`.
  return Promise.resolve(currentUser)
}
