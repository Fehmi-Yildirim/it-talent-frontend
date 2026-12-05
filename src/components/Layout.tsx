import { useState, useEffect, } from 'react'
import type { ComponentProps, ReactNode } from 'react'
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  Outlet,
  useNavigate,
  useLocation,
} from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'
import { useTranslation } from '../i18n/useTranslation'
import {
  getLocalizedPath,
  getPathWithoutLocale,
} from '../i18n/routing'
import './Layout.css'

type Translation = ReturnType<typeof useTranslation>
type AuthUser = ReturnType<typeof useAuth>['user']

type LanguageSwitcherProps = {
  language: Translation['language']
  setLanguage: Translation['setLanguage']
  t: Translation['t']
}

function Link(props: ComponentProps<typeof RouterLink>) {
  const { language } = useTranslation()

  const to =
    typeof props.to === 'string'
      ? getLocalizedPath(props.to, language)
      : props.to

  return <RouterLink {...props} to={to} />
}

function NavLink(props: ComponentProps<typeof RouterNavLink>) {
  const { language } = useTranslation()

  const to =
    typeof props.to === 'string'
      ? getLocalizedPath(props.to, language)
      : props.to

  return <RouterNavLink {...props} to={to} />
}

function LanguageSwitcher({
  language,
  setLanguage,
  t,
}: LanguageSwitcherProps) {
  return (
    <div className="language-switcher">
      <select
        id="language-select"
        value={language}
        onChange={(event) =>
          setLanguage(event.target.value as typeof language)
        }
        aria-label={t('common.language')}
      >
        <option value="en">EN</option>
        <option value="nl">NL</option>
      </select>
    </div>
  )
}

type UserActionsProps = {
  user: AuthUser
  onLogout: () => void
  logoutLabel: string
  languageSwitcher: ReactNode
  isUserMenuOpen: boolean
  setIsUserMenuOpen: React.Dispatch<React.SetStateAction<boolean>>
  profileLabel: string
  onProfileClick: () => void
}

function UserActions({
  user,
  onLogout,
  logoutLabel,
  languageSwitcher,
  isUserMenuOpen,
  setIsUserMenuOpen,
  profileLabel,
  onProfileClick,
}: UserActionsProps) {
  return (
    <div className="main-nav__user-actions">
      <div className="main-nav__user-menu">
        <button
          type="button"
          className="main-nav__user main-nav__user-trigger"
          aria-expanded={isUserMenuOpen}
          aria-controls="user-account-submenu"
          onClick={() => setIsUserMenuOpen((isOpen) => !isOpen)}
        >
          <span className="main-nav__avatar" aria-hidden="true">👤</span>
          {user?.firstName} {user?.lastName}
          {user?.isDemo && (
            <span className="demo-badge">DEMO</span>
          )}
          <span
            className="recruiter-candidate-nav__chevron"
            aria-hidden="true"
          />
        </button>

        <div
          id="user-account-submenu"
          className="recruiter-candidate-nav__submenu"
          hidden={!isUserMenuOpen}
        >
          <NavLink
            to="/profile"
            className="main-nav__link"
            onClick={onProfileClick}
          >
            {profileLabel}
          </NavLink>
        </div>
      </div>

      <div className="main-nav__account-controls">
        {languageSwitcher}

        <button
          className="main-nav__logout"
          type="button"
          onClick={onLogout}
        >
          {logoutLabel}
        </button>
      </div>
    </div>
  )
}

function Layout() {
  const { language, setLanguage, t } = useTranslation()
  const navigate = useNavigate()
  const location = useLocation()
  const { user, isAuthenticated, logout } = useAuth()

  const [isAdminNavOpen, setIsAdminNavOpen] = useState(false)
  const [isMobileNavOpen, setIsMobileNavOpen] = useState(false)

  const [isPagesMenuOpen, setIsPagesMenuOpen] = useState(
    () =>
      getPathWithoutLocale(location.pathname).startsWith(
        '/admin/content',
      ),
  )

  const [isRecruitmentMenuOpen, setIsRecruitmentMenuOpen] = useState(false)
  const [isCareerMenuOpen, setIsCareerMenuOpen] = useState(false)
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false)

  const [isMobileViewport, setIsMobileViewport] = useState(
    () => window.innerWidth <= 820,
  )

  const isAdmin = user?.role === 'ADMIN'
  const isCandidate = user?.role === 'CANDIDATE'
  const isRecruiter = user?.role === 'RECRUITER'

  const currentPath = getPathWithoutLocale(location.pathname)

  const isPublicPage =
    currentPath === '/' ||
    currentPath === '/about-this-app' ||
    currentPath === '/over-deze-app'

  const showAdminShell =
    isAuthenticated && isAdmin && !isPublicPage

  useEffect(() => {
    if (
      getPathWithoutLocale(location.pathname).startsWith(
        '/admin/content',
      )
    ) {
      setIsPagesMenuOpen(true)
    }
  }, [location.pathname])


  useEffect(() => {
    setIsMobileNavOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const previousOverflow = document.body.style.overflow
    const shouldLockScroll = isMobileNavOpen || isAdminNavOpen

    if (shouldLockScroll) {
      document.body.style.overflow = 'hidden'
    }

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isMobileNavOpen, isAdminNavOpen])

  useEffect(() => {
    function handleResize() {
      const isMobile = window.innerWidth <= 820

      setIsMobileViewport(isMobile)

      if (!isMobile) {
        setIsMobileNavOpen(false)
        setIsAdminNavOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)

    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsMobileNavOpen(false)
        setIsAdminNavOpen(false)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  function handleLogout() {
    logout()
    setIsMobileNavOpen(false)
    setIsAdminNavOpen(false)
    navigate(getLocalizedPath('/login', language), {
      replace: true,
    })
  }

  function closeAdminNav() {
    setIsAdminNavOpen(false)
  }

  function closeMobileNav() {
    setIsMobileNavOpen(false)
  }

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `main-nav__link${isActive ? ' active' : ''}`

  const languageSwitcher = (
    <LanguageSwitcher
      language={language}
      setLanguage={setLanguage}
      t={t}
    />
  )

  const userActions = (
    <UserActions
      user={user}
      onLogout={handleLogout}
      logoutLabel={t('common.logout')}
      languageSwitcher={languageSwitcher}
      isUserMenuOpen={isUserMenuOpen}
      setIsUserMenuOpen={setIsUserMenuOpen}
      profileLabel={t('common.profile')}
      onProfileClick={() => setIsUserMenuOpen(false)}
    />
  )

  const accountLinks = (onNavigate?: () => void) => (
    <NavLink
      to="/dashboard"
      className={navLinkClass}
      onClick={onNavigate}
    >
      {t('common.dashboard')}
    </NavLink>
  )

  return (
    <>
      <a className="skip-link" href="#main-content">
        {t('accessibility.skipToMainContent')}
      </a>

      {showAdminShell ? (
        <div className="app-shell app-shell--admin">
          <aside
            className={`admin-sidebar${isAdminNavOpen ? ' is-open' : ''}`}
            id="admin-navigation"
            inert={isMobileViewport && !isAdminNavOpen}
          >
            <Link
              className="admin-sidebar__brand"
              to="/admin/users"
              onClick={closeAdminNav}
            >
              <span className="admin-sidebar__brand-mark">M</span>
              <span>MatchIT</span>
            </Link>

            <div className="admin-sidebar__section">
              <span className="admin-sidebar__label">
                {t('dashboard.admin.administration')}
              </span>

              <nav
                className="admin-sidebar__nav"
                aria-label={t('accessibility.mainNavigation')}
              >
                <NavLink
                  to="/admin/users"
                  className={navLinkClass}
                  onClick={closeAdminNav}
                >
                  <span aria-hidden="true">👥</span>
                  {t('dashboard.admin.manageUsers')}
                </NavLink>

                <NavLink
                  to="/admin/skills"
                  className={navLinkClass}
                  onClick={closeAdminNav}
                >
                  <span aria-hidden="true">✦</span>
                  {t('dashboard.admin.manageSkills')}
                </NavLink>

                <div className="admin-sidebar__group">
                  <button
                    type="button"
                    className="admin-sidebar__group-label"
                    aria-expanded={isPagesMenuOpen}
                    aria-controls="admin-pages-subnav"
                    onClick={() =>
                      setIsPagesMenuOpen((isOpen) => !isOpen)
                    }
                  >
                    <span className="admin-sidebar__group-title">
                      <span aria-hidden="true">🖋️</span>
                      {t('adminContent.title')}
                    </span>

                    <span
                      className="admin-sidebar__chevron"
                      aria-hidden="true"
                    />
                  </button>

                  <div
                    id="admin-pages-subnav"
                    className="admin-sidebar__subnav"
                    hidden={!isPagesMenuOpen}
                  >
                    <NavLink
                      to="/admin/content"
                      end
                      className={navLinkClass}
                      onClick={closeAdminNav}
                    >
                      {t('dashboard.admin.allPages')}
                    </NavLink>

                    <NavLink
                      to="/admin/content/new"
                      className={navLinkClass}
                      onClick={closeAdminNav}
                    >
                      {t('dashboard.admin.newPage')}
                    </NavLink>
                  </div>
                </div>
              </nav>
            </div>

            <div className="admin-sidebar__footer">
              <NavLink
                to="/"
                end
                className={navLinkClass}
                onClick={closeAdminNav}
              >
                <span aria-hidden="true">↗</span>
                {t('common.viewPublicWebsite')}
              </NavLink>
            </div>

          </aside>

          <div className="admin-sidebar__mobile-actions">
            {accountLinks(closeAdminNav)}
            {userActions}
          </div>
          {isAdminNavOpen && (
            <button
              className="admin-sidebar__overlay"
              type="button"
              aria-label={t('accessibility.closeNavigation')}
              onClick={closeAdminNav}
            />
          )}

          <div className="admin-main">
            <header className="admin-topbar">
              <button
                className="admin-topbar__menu"
                type="button"
                aria-label={t('accessibility.toggleNavigation')}
                aria-expanded={isAdminNavOpen}
                aria-controls="admin-navigation"
                onClick={() =>
                  setIsAdminNavOpen((isOpen) => !isOpen)
                }
              >
                <span aria-hidden="true">☰</span>
              </button>

              <div className="admin-topbar__right">
                {accountLinks()}
                {userActions}
              </div>

            </header>

            <main id="main-content" className="app-content">
              <Outlet />
            </main>
          </div>
        </div>
      ) : (
        <div className="app-shell">
          <header className="site-header">
            <nav
              className="main-nav"
              aria-label={t('accessibility.mainNavigation')}
            >
              <Link
                className="main-nav__brand"
                to="/"
                onClick={closeMobileNav}
              >
                MatchIT
              </Link>

              <button
                className="main-nav__mobile-toggle"
                type="button"
                aria-label={
                  isMobileNavOpen
                    ? t('accessibility.closeNavigation')
                    : t('accessibility.openNavigation')
                }
                aria-expanded={isMobileNavOpen}
                aria-controls="main-mobile-navigation"
                onClick={() =>
                  setIsMobileNavOpen((isOpen) => !isOpen)
                }
              >
                <span aria-hidden="true">
                  {isMobileNavOpen ? '×' : '☰'}
                </span>
              </button>

              <div
                className={`main-nav__mobile-panel${isMobileNavOpen ? ' is-open' : ''}`}
                id="main-mobile-navigation"
              >
                {isAuthenticated ? (
                  <>
                    <div className="main-nav__links">
                      <NavLink
                        to="/"
                        end
                        className={navLinkClass}
                        onClick={closeMobileNav}
                      >
                        {t('common.home')}
                      </NavLink>

                      <NavLink
                        to="/about"
                        end
                        className={navLinkClass}
                        onClick={closeMobileNav}
                      >
                        {t('common.aboutThisApp')}
                      </NavLink>

                      {isRecruiter && (
                        <div className="recruiter-candidate-nav__group">
                          <button
                            type="button"
                            className="main-nav__link recruiter-candidate-nav__trigger"
                            aria-expanded={isRecruitmentMenuOpen}
                            aria-controls="recruiter-subnav"
                            onClick={() => {
                              setIsRecruitmentMenuOpen((isOpen) => !isOpen)
                            }}
                          >
                            {t('dashboard.recruiter.recruitment')}
                            <span
                              className="recruiter-candidate-nav__chevron"
                              aria-hidden="true"
                            />
                          </button>

                          <div
                            id="recruiter-subnav"
                            className="recruiter-candidate-nav__submenu"
                            hidden={!isRecruitmentMenuOpen}
                          >
                            <NavLink
                              to="/recruiter/jobs"
                              className={navLinkClass}
                              onClick={() => setIsRecruitmentMenuOpen(false)}
                            >
                              {t('dashboard.recruiter.jobs')}
                            </NavLink>

                            <NavLink
                              to="/recruiter/matches"
                              className={navLinkClass}
                              onClick={() => setIsRecruitmentMenuOpen(false)}
                            >
                              {t('common.myMatches')}
                            </NavLink>

                            <NavLink
                              to="/recruiter/applications"
                              className={navLinkClass}
                              onClick={() => setIsRecruitmentMenuOpen(false)}
                            >
                              {t('common.applications')}
                            </NavLink>
                          </div>
                        </div>
                      )}{isCandidate && (
                        <div className="recruiter-candidate-nav__group">
                          <button
                            type="button"
                            className="main-nav__link recruiter-candidate-nav__trigger"
                            aria-expanded={isCareerMenuOpen}
                            aria-controls="candidate-subnav"
                            onClick={() => {
                              setIsCareerMenuOpen((isOpen) => !isOpen)
                            }}
                          >
                            {t('dashboard.candidate.myCareer')}
                            <span
                              className="recruiter-candidate-nav__chevron"
                              aria-hidden="true"
                            />
                          </button>

                          <div
                            id="candidate-subnav"
                            className="recruiter-candidate-nav__submenu"
                            hidden={!isCareerMenuOpen}
                          >
                            <NavLink
                              to="/jobs"
                              className={navLinkClass}
                              onClick={() => setIsCareerMenuOpen(false)}
                            >
                              {t('common.findJobs')}
                            </NavLink>

                            <NavLink
                              to="/matches"
                              className={navLinkClass}
                              onClick={() => setIsCareerMenuOpen(false)}
                            >
                              {t('common.myMatches')}
                            </NavLink>

                            <NavLink
                              to="/applications"
                              className={navLinkClass}
                              onClick={() => setIsCareerMenuOpen(false)}
                            >
                              {t('common.applications')}
                            </NavLink>
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="main-nav__actions">
                      {accountLinks(closeMobileNav)}
                      {userActions}
                    </div>
                  </>
                ) : (
                  <div className="main-nav__links">
                    <NavLink
                      to="/"
                      end
                      className={navLinkClass}
                      onClick={closeMobileNav}
                    >
                      {t('common.home')}
                    </NavLink>

                    <NavLink
                      to="/about"
                      end
                      className={navLinkClass}
                      onClick={closeMobileNav}
                    >
                      {t('common.aboutThisApp')}
                    </NavLink>

                    <NavLink
                      to="/login"
                      className={navLinkClass}
                      onClick={closeMobileNav}
                    >
                      {t('common.login')}
                    </NavLink>

                    <NavLink
                      to="/register"
                      className={navLinkClass}
                      onClick={closeMobileNav}
                    >
                      {t('common.register')}
                    </NavLink>

                    {languageSwitcher}
                  </div>
                )}
              </div>
            </nav>
          </header>

          <main id="main-content" className="app-content">
            <Outlet />
          </main>
        </div>
      )}

    </>
  )
}

export default Layout
