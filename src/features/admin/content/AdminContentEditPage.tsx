import { useEffect, useState } from 'react'
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom'
import { useTranslation } from '../../../i18n/useTranslation'
import ConfirmDialog from '../../../components/ConfirmDialog/ConfirmDialog'
import {
    getContentPage,
    updateContentTranslation,
    deleteContentTranslation,
    type ContentLocale,
    type ContentPage,
    type ContentStatus,
} from '../content.api'
import CmsRichTextEditor from './CmsRichTextEditor'
import type { JSONContent } from '@tiptap/core'
import './AdminContentPage.css'
import {
    required,
    maxLength,
    validate,
} from '../../../validation/validators'
import { validateRichTextContent } from '../../../validation/contentValidators'
import type { ValidationError } from '../../../validation/validationTypes'

const INITIAL_CONTENT: JSONContent = {
    type: 'doc',
    content: [{ type: 'paragraph' }],
}

const CONTENT_STATUSES: ContentStatus[] = [
    'DRAFT',
    'PUBLISHED',
    'PRIVATE',
    'ARCHIVED',
]

const validateTitle = (value: string) => {
    return validate(value.trim(), [required, maxLength(200)])
}

function getStatusLabel(status: ContentStatus): string {
    return status.charAt(0) + status.slice(1).toLowerCase()
}

export default function AdminContentEditPage() {
    const { t, language } = useTranslation()
    const { pageId } = useParams<{ pageId: string }>()
    const [searchParams] = useSearchParams()

    const requestedLocale = searchParams.get('locale')

    const activeLocale: ContentLocale =
        requestedLocale === 'en' || requestedLocale === 'nl'
            ? requestedLocale
            : language === 'en'
                ? 'en'
                : 'nl'

    const [page, setPage] = useState<ContentPage | null>(null)
    const [locale, setLocale] = useState<ContentLocale>(activeLocale)
    const [title, setTitle] = useState('')
    const [content, setContent] = useState<JSONContent>(INITIAL_CONTENT)
    const [status, setStatus] = useState<ContentStatus>('DRAFT')

    const [titleError, setTitleError] = useState<ValidationError | undefined>()
    const [contentError, setContentError] = useState<ValidationError | undefined>()

    const [isLoading, setIsLoading] = useState(true)
    const [isSaving, setIsSaving] = useState(false)
    const [isDeletingTranslation, setIsDeletingTranslation] = useState(false)
    const [confirmDeleteTranslation, setConfirmDeleteTranslation] = useState(false)

    const [error, setError] = useState<string | null>(null)
    const [success, setSuccess] = useState<string | null>(null)

    const selectedTranslation = page?.translations.find(
        (item) => item.locale === locale,
    )

    const getValidationMessage = (
        validationError: ValidationError,
        field: 'title' | 'content',
    ): string => {
        switch (validationError.code) {
            case 'required':
                return field === 'title'
                    ? t('adminContent.validation.titleRequired')
                    : t('adminContent.validation.contentRequired')
            case 'maxLength':
                return t('adminContent.validation.titleMaxLength')
            default:
                return t('adminContent.validation.invalidValue')
        }
    }

    const validateForm = () => {
        const newTitleError = validateTitle(title)
        const newContentError = validateRichTextContent(content)

        setTitleError(newTitleError)
        setContentError(newContentError)

        return !newTitleError && !newContentError
    }

    const loadTranslationIntoEditor = (
        translation: ContentPage['translations'][number] | undefined,
    ) => {
        setTitle(translation?.title ?? '')
        setContent(
            (translation?.content as JSONContent | null) ?? INITIAL_CONTENT,
        )
        setStatus(translation?.status ?? 'DRAFT')
        setTitleError(undefined)
        setContentError(undefined)
        setError(null)
        setSuccess(null)
    }

    useEffect(() => {
        if (!pageId) return

        let isCurrent = true

        const loadPage = async () => {
            setIsLoading(true)
            setError(null)

            try {
                const loadedPage = await getContentPage(pageId)
                if (!isCurrent) return

                setPage(loadedPage)

                const preferredLocale: ContentLocale =
                    loadedPage.translations.some(
                        (item) => item.locale === activeLocale,
                    )
                        ? activeLocale
                        : loadedPage.translations[0]?.locale ?? activeLocale

                setLocale(preferredLocale)

                const translation = loadedPage.translations.find(
                    (item) => item.locale === preferredLocale,
                )

                setTitle(translation?.title ?? '')
                setContent(
                    (translation?.content as JSONContent | null) ?? INITIAL_CONTENT,
                )
                setStatus(translation?.status ?? 'DRAFT')
            } catch {
                if (isCurrent) {
                    setError(t('adminContent.loadError'))
                }
            } finally {
                if (isCurrent) setIsLoading(false)
            }
        }

        void loadPage()

        return () => {
            isCurrent = false
        }
    }, [pageId, activeLocale, t])


    const handleSave = async () => {
        if (!pageId || !validateForm()) return

        setIsSaving(true)
        setError(null)
        setSuccess(null)

        try {
            const updatedTranslation = await updateContentTranslation(
                pageId,
                locale,
                {
                    title: title.trim(),
                    content,
                    status,
                },
            )

            setPage((current) => {
                if (!current) return current

                return {
                    ...current,
                    translations: [
                        ...current.translations.filter(
                            (item) => item.locale !== locale,
                        ),
                        updatedTranslation,
                    ],
                }
            })
            setSuccess(t('adminContent.saveSuccess'))
        } catch {
            setError(t('adminContent.updateError'))
        } finally {
            setIsSaving(false)
        }
    }

    const handleDeleteTranslation = async () => {
        if (!pageId || !selectedTranslation) return

        setIsDeletingTranslation(true)
        setError(null)
        setSuccess(null)

        try {
            await deleteContentTranslation(pageId, locale)

            setPage((current) => {
                if (!current) return current

                return {
                    ...current,
                    translations: current.translations.filter(
                        (item) => item.locale !== locale,
                    ),
                }
            })

            setTitle('')
            setContent(INITIAL_CONTENT)
            setStatus('DRAFT')
            setTitleError(undefined)
            setContentError(undefined)
            setConfirmDeleteTranslation(false)
        } catch {
            setError(t('adminContent.deleteError'))
            setConfirmDeleteTranslation(false)
        } finally {
            setIsDeletingTranslation(false)
        }
    }

    if (!pageId) {
        return <Navigate to="/admin/content" replace />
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

    if (!page && !error) {
        return <Navigate to="/admin/content" replace />
    }

    return (
        <div className="admin-content-page">
            <h1>{t('adminContent.editPage')}{page ? `: ${selectedTranslation?.title || title || 'Untitled page'}` : ''}</h1>

            {error && (
                <p
                    className="admin-content-message admin-content-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            {success && (
                <p
                    className="admin-content-message admin-content-success"
                    role="status"
                >
                    {success}
                </p>
            )}

            {page && (
                <section className="admin-content-section admin-content-editor-section">
                    <div className="admin-content-section-header">
                        <h2>
                            {t('adminContent.editPage')}: {selectedTranslation?.title || title || 'Untitled page'}
                        </h2>
                    </div>

                    <form
                        className="admin-content-drawer-form"
                        noValidate
                        onSubmit={(event) => {
                            event.preventDefault()
                            void handleSave()
                        }}
                    >
                        <div className="admin-content-field">
                            <label htmlFor="content-locale">
                                {t('adminContent.selectLocale')}
                            </label>

                            <select
                                id="content-locale"
                                value={locale}
                                onChange={(event) => {
                                    const nextLocale = event.target.value as ContentLocale
                                    const translation = page.translations.find(
                                        (item) => item.locale === nextLocale,
                                    )

                                    loadTranslationIntoEditor(translation)
                                    setLocale(nextLocale)
                                }}
                                disabled={isSaving || isDeletingTranslation}
                            >
                                <option value="nl">
                                    {t('adminContent.dutch')}
                                </option>
                                <option value="en">
                                    {t('adminContent.english')}
                                </option>
                            </select>
                        </div>

                        <div className="admin-content-field">
                            <label htmlFor="content-title">
                                {t('adminContent.titleLabel')}
                            </label>

                            <input
                                id="content-title"
                                type="text"
                                className={`form-control ${titleError ? 'form-control--invalid' : ''}`}
                                maxLength={200}
                                value={title}
                                onChange={(event) => {
                                    setTitle(event.target.value)
                                    setTitleError(undefined)
                                }}
                                onBlur={() => {
                                    setTitleError(validateTitle(title))
                                }}
                                aria-invalid={Boolean(titleError)}
                                aria-describedby={
                                    titleError ? 'content-title-error' : undefined
                                }
                                disabled={isSaving || isDeletingTranslation}
                            />

                            {titleError && (
                                <span
                                    id="content-title-error"
                                    className="form-field-error"
                                    role="alert"
                                >
                                    {getValidationMessage(titleError, 'title')}
                                </span>
                            )}
                        </div>

                        <div className="admin-content-field">
                            <label htmlFor="content-status">Status</label>
                            <select
                                id="content-status"
                                value={status}
                                onChange={(event) =>
                                    setStatus(event.target.value as ContentStatus)
                                }
                                disabled={isSaving || isDeletingTranslation}
                            >
                                {CONTENT_STATUSES.map((item) => (
                                    <option key={item} value={item}>
                                        {getStatusLabel(item)}
                                    </option>
                                ))}
                            </select>
                        </div>

                        <div className="admin-content-field admin-content-rich-editor">
                            <CmsRichTextEditor
                                value={content}
                                onChange={(nextContent) => {
                                    setContent(nextContent)
                                    setContentError(undefined)
                                }}
                                onBlur={(nextContent) => {
                                    setContentError(validateRichTextContent(nextContent))
                                }}
                                invalid={Boolean(contentError)}
                                disabled={isSaving || isDeletingTranslation}
                            />

                            {contentError && (
                                <span
                                    className="form-field-error"
                                    role="alert"
                                >
                                    {getValidationMessage(contentError, 'content')}
                                </span>
                            )}
                        </div>

                        <div className="admin-content-actions">
                            {selectedTranslation && page.translations.length > 1 && (
                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setConfirmDeleteTranslation(true)}
                                    disabled={isDeletingTranslation || isSaving}
                                >
                                    {t('adminContent.deleteTranslation')}
                                </button>
                            )}

                            <button
                                type="submit"
                                className="btn btn-primary"
                                disabled={isSaving || isDeletingTranslation}
                            >
                                {isSaving
                                    ? t('adminContent.saving')
                                    : t('adminContent.save')}
                            </button>

                            <Link
                                to="/admin/content"
                                className="btn btn-secondary"
                            >
                                {t('common.cancel')}
                            </Link>
                        </div>
                    </form>
                </section>
            )}

            <ConfirmDialog
                open={confirmDeleteTranslation}
                title={t('adminContent.deleteTranslation')}
                message={t('adminContent.deleteTranslationConfirmation')}
                confirmLabel={t('common.delete')}
                cancelLabel={t('common.cancel')}
                onConfirm={() => void handleDeleteTranslation()}
                onCancel={() => setConfirmDeleteTranslation(false)}
                destructive
            />
        </div>
    )
}
