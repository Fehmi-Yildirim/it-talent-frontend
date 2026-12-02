import '@testing-library/jest-dom/vitest'
import { render, screen } from '../test-utils'
import { RouterProvider } from 'react-router-dom'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { router } from '../../src/app/routes'
import { AuthProvider } from '../../src/features/auth/AuthProvider'
import { getCurrentUser } from '../../src/features/auth/auth.api'
import { getAccessToken } from '../../src/features/auth/auth.storage'
import {
  getCandidateDashboard,
  getRecruiterDashboard,
} from '../../src/features/dashboard/dashboard.api'
import { ACCESS_TOKEN_KEY } from '../../src/config/app'


vi.mock('../../src/features/auth/auth.api', () => ({
  getCurrentUser: vi.fn(),
  login: vi.fn(),
}))

vi.mock('../../src/features/auth/auth.storage', () => ({
  getAccessToken: vi.fn(),
  setAccessToken: vi.fn(),
  clearAccessToken: vi.fn(),
}))

vi.mock('../../src/features/dashboard/dashboard.api', () => ({
  getCandidateDashboard: vi.fn(),
  getRecruiterDashboard: vi.fn(),
}))

const mockedGetCurrentUser = vi.mocked(getCurrentUser)
const mockedGetAccessToken = vi.mocked(getAccessToken)
const mockedGetCandidateDashboard = vi.mocked(getCandidateDashboard)
const mockedGetRecruiterDashboard = vi.mocked(getRecruiterDashboard)

beforeEach(() => {
  vi.clearAllMocks()
  mockedGetAccessToken.mockReturnValue(null)
})

describe('application routes', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    mockedGetAccessToken.mockReturnValue(null)
  })

  it('renders the landing page at /', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'MatchIT',
      }),
    ).toBeInTheDocument()
  })


  it('renders the Dutch landing page at /nl/', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/nl/')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'MatchIT',
      }),
    ).toBeInTheDocument()

    expect(router.state.location.pathname).toBe('/nl/')
  })

  it('renders the Dutch register page at /nl/registreren', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/nl/registreren')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole(
        'heading',
        { name: 'Registreren' },
        { timeout: 10000 },
      ),
    ).toBeInTheDocument()

    expect(router.state.location.pathname).toBe('/nl/registreren')
  })

  it('renders the not-found page for unsupported language prefixes', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/fr/about')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Page not found',
      }),
    ).toBeInTheDocument()
  })

  it('renders the login page at /login', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/login')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Login',
      }),
    ).toBeInTheDocument()
  })

  it('renders the register page at /register', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/register')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Register',
      }, { timeout: 5000 }),
    ).toBeInTheDocument()
  })

  it('redirects unauthenticated users from /dashboard to /login', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/dashboard')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Login',
      }),
    ).toBeInTheDocument()
  })

  it('redirects unauthenticated users from /profile to /login', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/profile')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Login',
      }),
    ).toBeInTheDocument()
  })

  it('renders dashboard for authenticated users', async () => {
    mockedGetAccessToken.mockReturnValue(ACCESS_TOKEN_KEY)

    mockedGetCurrentUser.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'CANDIDATE',
      status: 'ACTIVE',
      isDemo: false,
      candidate: null,
      recruiter: null,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    })

    mockedGetCandidateDashboard.mockResolvedValue({
      profile: {
        status: 'ACTIVE',
        completionPercentage: 75,
        headline: 'Backend Developer',
        summary: 'Experienced developer',
        location: 'Amsterdam',
        salaryMin: '4000',
        salaryMax: '6000',
        currency: 'EUR',
        availabilityDate: null,
        remotePreference: 'HYBRID',
      },
      applications: {
        total: 3,
        byStatus: {
          PENDING: 1,
          REVIEWING: 1,
          ACCEPTED: 1,
          REJECTED: 0,
          WITHDRAWN: 0,
        },
        recent: [],
      },
      jobs: {
        recommendedCount: 2,
        availableCount: 10,
        recent: [],
      },
      skills: {
        total: 4,
        items: [],
      },
    })

    await router.navigate('/dashboard')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Dashboard',
      }, { timeout: 5000 }),
    ).toBeInTheDocument()

    expect(
      await screen.findByText('75% complete'),
    ).toBeInTheDocument()

    expect(
      await screen.findByText('Total applications'),
    ).toBeInTheDocument()

    expect(mockedGetCandidateDashboard).toHaveBeenCalledTimes(1)
    expect(mockedGetRecruiterDashboard).not.toHaveBeenCalled()
  })

  it('renders profile for authenticated users', async () => {
    mockedGetAccessToken.mockReturnValue(ACCESS_TOKEN_KEY)

    mockedGetCurrentUser.mockResolvedValue({
      id: 'user-1',
      email: 'test@example.com',
      firstName: 'John',
      lastName: 'Doe',
      role: 'CANDIDATE',
      status: 'ACTIVE',
      isDemo: false,
      candidate: null,
      recruiter: null,
      createdAt: '2026-01-01T00:00:00.000Z',
      updatedAt: '2026-01-01T00:00:00.000Z',
    })

    await router.navigate('/profile')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Profile',
      }, { timeout: 5000 }),
    ).toBeInTheDocument()
  })

  it('renders the not-found page for unknown routes', async () => {
    mockedGetAccessToken.mockReturnValue(null)

    await router.navigate('/this-route-does-not-exist')

    render(
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>,
    )

    expect(
      await screen.findByRole('heading', {
        name: 'Page not found',
      }),
    ).toBeInTheDocument()
  })
})
