import { useCallback, useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from '../../../i18n/useTranslation'
import ConfirmDialog from '../../../components/ConfirmDialog/ConfirmDialog'
import {
    getContentPages,
    deleteContentPage,
    type ContentLocale,
    type ContentPage,
} from '../content.api'
import './AdminContentPage.css'
import ActionMenu from '../../../components/ActionMenu/ActionMenu'

function getStatusLabel(status: ContentPage['translations'][number]['status']): string {
    return status.charAt(0) + status.slice(1).toLowerCase()
}

export default function AdminContentPage() {
    const { t, language } = useTranslation()
    const navigate = useNavigate()
    const activeLocale: ContentLocale = language === 'en' ? 'en' : 'nl'

    const [pages, setPages] = useState<ContentPage[]>([])
    const [tableLocale, setTableLocale] = useState<ContentLocale>(activeLocale)
    const [isLoading, setIsLoading] = useState(true)
    const [isDeleting, setIsDeleting] = useState(false)
    const [pageToDelete, setPageToDelete] = useState<ContentPage | null>(null)
    const [error, setError] = useState<string | null>(null)

    const loadPages = useCallback(async () => {
        setIsLoading(true)
        setError(null)

        try {
            const data = await getContentPages()
            setPages(data)
        } catch {
            setError(t('adminContent.loadError'))
        } finally {
            setIsLoading(false)
        }
    }, [t])

    useEffect(() => {
        void loadPages()
    }, [loadPages])

    useEffect(() => {
        setTableLocale(activeLocale)
    }, [activeLocale])

    const handleDeletePage = async () => {
        if (!pageToDelete) return

        setIsDeleting(true)
        setError(null)

        try {
            await deleteContentPage(pageToDelete.id)
            setPages((current) =>
                current.filter((page) => page.id !== pageToDelete.id),
            )
            setPageToDelete(null)
        } catch {
            setError(t('adminContent.deleteError'))
            setPageToDelete(null)
        } finally {
            setIsDeleting(false)
        }
    }

    if (isLoading) {
        return (
            <div
                className="admin-content-page admin-content-loading"
                role="status"
                aria-live="polite"
            >
                <p>{t('adminContent.loading')}</p>
            </div>
        )
    }

    return (
        <div className="admin-content-page">
            <h1>{t('adminContent.title')}</h1>
            <p>{t('adminContent.description')}</p>

            {error && (
                <p
                    className="admin-content-message admin-content-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            <section className="admin-content-section admin-content-overview">
                <div className="admin-content-section-header">
                    <h2>{t('adminContent.existingPages')}</h2>

                    <Link
                        to="/admin/content/new"
                        className="btn btn-primary"
                    >
                        {t('adminContent.newPage')}
                    </Link>
                </div>

                {pages.length === 0 ? (
                    <p>{t('adminContent.noPages')}</p>
                ) : (
                    <div className="admin-content-table-wrapper">
                        <table className="admin-content-table">
                            <thead>
                                <tr>
                                    <th>{t('common.page')}</th>
                                    <th>{t('common.translations')}</th>
                                    <th>Status</th>
                                    <th>{t('common.actions')}</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pages.map((page) => {
                                    const activeTranslation = page.translations.find(
                                        (item) => item.locale === tableLocale,
                                    )
                                    const fallbackTranslation = page.translations[0]
                                    const displayedTranslation =
                                        activeTranslation ?? fallbackTranslation
                                    const displayedTitle =
                                        displayedTranslation?.title || '—'
                                    const otherTranslations = page.translations.filter(
                                        (item) => item.locale !== tableLocale,
                                    )

                                    return (
                                        <tr key={page.id}>
                                            <td className="admin-content-page-title-cell">
                                                <span>{displayedTitle}</span>
                                                {!activeTranslation && displayedTranslation && (
                                                    <span className="admin-content-fallback-locale">
                                                        {displayedTranslation.locale.toUpperCase()}
                                                    </span>
                                                )}
                                            </td>

                                            <td>
                                                <div className="admin-content-translation-list">
                                                    {otherTranslations.length > 0 ? (
                                                        otherTranslations.map((translation) => (
                                                            <button
                                                                key={translation.id}
                                                                type="button"
                                                                className="admin-content-translation-badge"
                                                                onClick={() =>
                                                                    setTableLocale(translation.locale)
                                                                }
                                                                aria-label={`Show pages in ${translation.locale.toUpperCase()}`}
                                                                aria-pressed={false}
                                                            >
                                                                {translation.locale.toUpperCase()}
                                                            </button>
                                                        ))
                                                    ) : (
                                                        <span className="admin-content-no-translations">
                                                            —
                                                        </span>
                                                    )}
                                                </div>
                                            </td>

                                            <td>
                                                {displayedTranslation
                                                    ? getStatusLabel(displayedTranslation.status)
                                                    : '—'}
                                            </td>

                                            <td className="admin-content-actions-cell">
                                                <ActionMenu
                                                    ariaLabel={`${t('common.actions')} - ${displayedTitle || page.id}`}
                                                    actions={[
                                                        {
                                                            label: t('adminContent.preview'),
                                                            onClick: () => {
                                                                const previewLocale =
                                                                    displayedTranslation?.locale ?? tableLocale
                                                                const previewUrl =
                                                                    `/admin/content/${page.id}/preview?locale=${previewLocale}`

                                                                window.open(
                                                                    previewUrl,
                                                                    '_blank',
                                                                    'noopener,noreferrer',
                                                                )
                                                            },
                                                            disabled: !displayedTranslation,
                                                        },
                                                        {
                                                            label: t('common.edit'),
                                                            onClick: () =>
                                                                navigate(
                                                                    `/admin/content/${page.id}/edit?locale=${displayedTranslation?.locale ?? tableLocale}`
                                                                ),
                                                        },
                                                        {
                                                            label: t('common.delete'),
                                                            onClick: () => setPageToDelete(page),
                                                            destructive: true,
                                                            disabled: isDeleting,
                                                        },
                                                    ]}
                                                />
                                            </td>
                                        </tr>
                                    )
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </section>

            <ConfirmDialog
                open={pageToDelete !== null}
                title={t('common.delete')}
                message={
                    pageToDelete
                        ? `${t('adminContent.deleteConfirmation')} ${pageToDelete.translations
                            .map(
                                (translation) =>
                                    `${translation.locale}: ${translation.slug}`,
                            )
                            .join(', ')}`
                        : ''
                }
                confirmLabel={t('common.delete')}
                cancelLabel={t('common.cancel')}
                onConfirm={() => void handleDeletePage()}
                onCancel={() => setPageToDelete(null)}
                destructive
            />
        </div>
    )
}
