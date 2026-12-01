import { apiClient } from '../../services/api/apiClient'
import type {
  AuthResponse,
  LoginRequest,
  RegisterRequest,
  RegisterResponse,
} from '../../types/auth'
import type { CurrentUser } from '../../types/user'
import type { DemoLoginRole } from '../../types/auth'

export function register(
  data: RegisterRequest,
): Promise<RegisterResponse> {
  return apiClient.post<RegisterResponse>('/auth/register', data)
}

export function login(data: LoginRequest): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>('/auth/login', data)
}

export function getCurrentUser(
  options?: { trackLoading?: boolean },
): Promise<CurrentUser> {
  if (options?.trackLoading === false) {
    return apiClient.getQuietly<CurrentUser>('/users/me')
  }

  return apiClient.get<CurrentUser>('/users/me')
}

export interface UpdateUserRequest {
  firstName: string
  lastName: string
}

export function updateCurrentUser(
  data: UpdateUserRequest,
): Promise<CurrentUser> {
  return apiClient.patch<CurrentUser>('/users/me', data)
}

export function demoLogin(role: DemoLoginRole): Promise<AuthResponse> {
  return apiClient.post<AuthResponse>('/auth/demo-login', { role })
}