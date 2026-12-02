import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../features/auth/useAuth'
import type { DemoLoginRole } from '../types/auth'
import { useTranslation } from '../i18n/useTranslation'
import { getLocalizedPath } from '../i18n/routing'
import {
  getPublicContentPage,
  type ContentLocale,
  type PublicContentPage,
} from '../features/admin/content.api'
import { PublicCmsContent } from '../components/PublicCmsContent'
import './LandingPage.css'

function LandingPage() {
  const { t, language } = useTranslation()
  const { isAuthenticated, demoLogin } = useAuth()
  const navigate = useNavigate()

  const locale: ContentLocale = language === 'en' ? 'en' : 'nl'

  const [loadingRole, setLoadingRole] = useState<DemoLoginRole | null>(null)
  const [showDemoLoadingOverlay, setShowDemoLoadingOverlay] = useState(false)
  const [demoLoginError, setDemoLoginError] = useState(false)
  const [cmsPage, setCmsPage] = useState<PublicContentPage | null>(null)

  useEffect(() => {
    let cancelled = false

    setCmsPage(null)

    getPublicContentPage('home', locale, { trackLoading: false })
      .then((page) => {
        if (!cancelled) {
          setCmsPage(page)
        }
      })
      .catch(() => {
        if (!cancelled) {
          setCmsPage(null)
        }
      })

    return () => {
      cancelled = true
    }
  }, [locale])

  const handleDemoLogin = async (role: DemoLoginRole) => {
    setLoadingRole(role)
    setShowDemoLoadingOverlay(false)
    setDemoLoginError(false)

    const overlayTimeout = window.setTimeout(() => {
      setShowDemoLoadingOverlay(true)
    }, 500)

    try {
      await demoLogin(role)
      navigate(role === 'CANDIDATE' ? '/jobs' : '/dashboard')
    } catch {
      setDemoLoginError(true)
    } finally {
      window.clearTimeout(overlayTimeout)
      setLoadingRole(null)
      setShowDemoLoadingOverlay(false)
    }
  }

  return (
    <div className="landing-page">
      <section className="landing-hero">
        <div className="landing-hero-content">
          <span className="landing-eyebrow">
            {t('landing.eyebrow')}
          </span>

          <h1>
            {cmsPage?.title ?? t('landing.title')}
          </h1>

          {!cmsPage && (
            <h2>{t('landing.subtitle')}</h2>
          )}

          <p className="landing-hero-description">
            {t('landing.description')}
          </p>

          <div className="landing-actions">
            {isAuthenticated ? (
              <Link to="/dashboard" className="landing-primary-button">
                {t('landing.goToDashboard')}
              </Link>
            ) : (
              <>
                <Link
                  to={getLocalizedPath('/register', language)}
                  className="landing-primary-button"
                >
                  {t('landing.getStarted')} →
                </Link>

                <Link to="/login" className="landing-secondary-button">
                  {t('common.login')}
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {cmsPage && (
        <PublicCmsContent content={cmsPage.content} />
      )}

      <section className="landing-audience">
        <article className="landing-card">
          <span className="landing-card-label">
            {t('landing.candidates.label')}
          </span>

          <h2>{t('landing.candidates.title')}</h2>

          <p>{t('landing.candidates.description')}</p>

          {!isAuthenticated && (
            <>
              <Link to={getLocalizedPath('/register', language)}>
                {t('landing.candidates.createAccount')}
              </Link>

              <span className="landing-flow-arrow" aria-hidden="true">
                ↓
              </span>

              <button
                type="button"
                className="landing-demo-button"
                disabled={loadingRole !== null}
                onClick={() => void handleDemoLogin('CANDIDATE')}
              >
                {loadingRole === 'CANDIDATE'
                  ? t('landing.demoLoading')
                  : t('landing.candidates.demoAccess')}
              </button>
            </>
          )}
        </article>

        <article className="landing-card">
          <span className="landing-card-label">
            {t('landing.recruiters.label')}
          </span>

          <h2>{t('landing.recruiters.title')}</h2>

          <p>{t('landing.recruiters.description')}</p>

          {!isAuthenticated && (
            <>
              <Link to={getLocalizedPath('/register', language)}>
                {t('landing.recruiters.getStarted')}
              </Link>

              <span className="landing-flow-arrow" aria-hidden="true">
                ↓
              </span>

              <button
                type="button"
                className="landing-demo-button"
                disabled={loadingRole !== null}
                onClick={() => void handleDemoLogin('RECRUITER')}
              >
                {loadingRole === 'RECRUITER'
                  ? t('landing.demoLoading')
                  : t('landing.recruiters.demoAccess')}
              </button>
            </>
          )}
        </article>
      </section>

      {demoLoginError && (
        <p className="landing-demo-error" role="alert">
          {t('landing.demoLoginError')}
        </p>
      )}

      {showDemoLoadingOverlay && loadingRole !== null && (
        <div
          className="demo-loading-overlay"
          role="status"
          aria-live="polite"
        >
          <div className="demo-loading-panel">
            <div className="demo-loading-spinner" />

            <span className="demo-loading-eyebrow">
              MatchIT PLATFORM
            </span>

            <h2>{t('landing.demoStartup.title')}</h2>

            <p className="demo-loading-description">
              {t('landing.demoStartup.description')}
            </p>

            <div className="demo-loading-services">
              {(['render', 'neon', 'github'] as const).map(
                (service) => (
                  <div className="demo-service" key={service}>
                    <span
                      className={`demo-service-indicator ${service === 'github' ? 'idle' : 'active'
                        }`}
                    />

                    <div>
                      <strong>
                        {t(`landing.demoStartup.${service}.name`)}
                      </strong>

                      <span>
                        {t(
                          `landing.demoStartup.${service}.description`,
                        )}
                      </span>
                    </div>

                    <span className="demo-service-status">
                      {t(`landing.demoStartup.${service}.status`)}
                    </span>
                  </div>
                ),
              )}
            </div>

            <div className="demo-loading-progress">
              <span />
            </div>

            <p className="demo-loading-role">
              {t('landing.demoStartup.account')}:{' '}
              {t(
                loadingRole === 'CANDIDATE'
                  ? 'landing.demoStartup.candidate'
                  : 'landing.demoStartup.recruiter',
              )}
            </p>
          </div>
        </div>
      )}

      <footer className="landing-footer">
        <span>© {new Date().getFullYear()} MatchIT</span>
      </footer>
    </div>
  )
}

export default LandingPage
