import { useState, type FormEvent } from 'react'
import type { JSONContent } from '@tiptap/core'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from '../../../i18n/useTranslation'
import { ApiError } from '../../../services/api/apiError'
import {
    required,
    maxLength,
    validate,
} from '../../../validation/validators'
import { validateRichTextContent } from '../../../validation/contentValidators'
import type { ValidationError } from '../../../validation/validationTypes'
import CmsRichTextEditor from './CmsRichTextEditor'
import {
    createContentPage,
    type ContentLocale,
} from '../content.api'
import './AdminContentPage.css'

const INITIAL_CONTENT: JSONContent = {
    type: 'doc',
    content: [{ type: 'paragraph' }],
}

export default function AdminContentNewPage() {
    const { t, language } = useTranslation()
    const navigate = useNavigate()

    const [locale, setLocale] = useState<ContentLocale>(
        language === 'en' ? 'en' : 'nl',
    )
    const [title, setTitle] = useState('')
    const [content, setContent] = useState<JSONContent>(INITIAL_CONTENT)
    const [isCreating, setIsCreating] = useState(false)
    const [error, setError] = useState<string | null>(null)

    const [titleError, setTitleError] =
        useState<ValidationError | undefined>()
    const [contentError, setContentError] =
        useState<ValidationError | undefined>()

    const validateTitle = (value: string) =>
        validate(value.trim(), [required, maxLength(200)])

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

    const handleCreate = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const normalizedTitle = title.trim()

        const newTitleError = validateTitle(normalizedTitle)
        const newContentError = validateRichTextContent(content)

        setTitleError(newTitleError)
        setContentError(newContentError)

        if (newTitleError || newContentError) {
            return
        }

        setIsCreating(true)
        setError(null)

        try {
            await createContentPage({
                title: normalizedTitle,
                locale,
                content: content as Record<string, unknown>,
            })

            navigate('/admin/content')
        } catch (requestError) {
            if (
                requestError instanceof ApiError &&
                requestError.status === 409
            ) {
                setError(t('adminContent.duplicateSlug'))
            } else {
                setError(t('adminContent.createError'))
            }
        } finally {
            setIsCreating(false)
        }
    }

    const handleCancel = () => {
        navigate('/admin/content')
    }

    return (
        <div className="admin-content-page">
            <h1>{t('adminContent.newPage')}</h1>
            <p>{t('adminContent.description')}</p>

            {error && (
                <p
                    className="admin-content-message admin-content-error"
                    role="alert"
                >
                    {error}
                </p>
            )}

            <section className="admin-content-section admin-content-create">
                <form
                    noValidate
                    onSubmit={(event) => void handleCreate(event)}
                >
                    <div className="admin-content-field">
                        <label htmlFor="content-locale">
                            {t('adminContent.selectLocale')}
                        </label>

                        <select
                            id="content-locale"
                            value={locale}
                            onChange={(event) =>
                                setLocale(event.target.value as ContentLocale)
                            }
                            disabled={isCreating}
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
                        <label htmlFor="content-page-title">
                            {t('adminContent.titleLabel')}
                        </label>

                        <input
                            id="content-page-title"
                            type="text"
                            className={`form-control${titleError ? ' form-control--invalid' : ''}`}
                            value={title}
                            onChange={(event) => {
                                setTitle(event.target.value)
                                setTitleError(undefined)
                            }}
                            onBlur={() => {
                                setTitleError(validateTitle(title))
                            }}
                            maxLength={200}
                            disabled={isCreating}
                            autoFocus
                            aria-invalid={Boolean(titleError)}
                            aria-describedby={
                                titleError ? 'content-title-error' : undefined
                            }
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

                    <div className="admin-content-field admin-content-rich-editor">
                        <CmsRichTextEditor
                            value={content}
                            onChange={(newContent) => {
                                setContent(newContent)
                                setContentError(undefined)
                            }}
                            onBlur={(newContent) => {
                                setContentError(
                                    validateRichTextContent(newContent),
                                )
                            }}
                            invalid={Boolean(contentError)}
                            disabled={isCreating}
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
                        <button
                            type="submit"
                            className="btn btn-primary"
                            disabled={isCreating}
                        >
                            {isCreating
                                ? t('adminContent.creating')
                                : t('adminContent.createPage')}
                        </button>

                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={handleCancel}
                            disabled={isCreating}
                        >
                            {t('common.cancel')}
                        </button>
                    </div>
                </form>
            </section>
        </div>
    )
}
