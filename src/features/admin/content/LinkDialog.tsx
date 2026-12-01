import { useEffect, useState } from 'react'
import type { FormEvent } from 'react'
import { useTranslation } from '../../../i18n/useTranslation'
import Modal from '../../../components/Modal/Modal'
import './LinkDialog.css'

interface LinkDialogProps {
    open: boolean
    initialUrl: string
    onApply: (url: string) => void
    onRemove: () => void
    onClose: () => void
}

function normalizeUrl(value: string): string | undefined {
    const url = value.trim()

    if (!url) return undefined

    if (url.startsWith('#')) return url

    if (url.startsWith('/') && !url.startsWith('//')) {
        return url
    }

    const normalizedUrl =
        /^[a-z][a-z\d+.-]*:/i.test(url)
            ? url
            : `https://${url}`

    try {
        const parsedUrl = new URL(normalizedUrl)

        if (
            parsedUrl.protocol === 'http:' ||
            parsedUrl.protocol === 'https:' ||
            parsedUrl.protocol === 'mailto:'
        ) {
            return normalizedUrl
        }
    } catch {
        return undefined
    }

    return undefined
}

export default function LinkDialog({
    open,
    initialUrl,
    onApply,
    onRemove,
    onClose,
}: LinkDialogProps) {
    const { t } = useTranslation()
    const [url, setUrl] = useState(initialUrl)
    const [invalid, setInvalid] = useState(false)

    useEffect(() => {
        if (!open) return

        setUrl(initialUrl)
        setInvalid(false)
    }, [open, initialUrl])

    const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault()

        const normalizedUrl = normalizeUrl(url)

        if (!normalizedUrl) {
            setInvalid(true)
            return
        }

        onApply(normalizedUrl)
    }

    const handleUrlChange = (value: string) => {
        setUrl(value)

        if (invalid) {
            setInvalid(false)
        }
    }

    return (
        <Modal
            open={open}
            onClose={onClose}
            title={t('adminContent.editor.linkDialogTitle')}
            closeLabel={t('adminContent.editor.linkCancel')}
        >
            <form
                className="link-dialog"
                onSubmit={handleSubmit}
                noValidate
            >
                <div className="link-dialog__field">
                    <label
                        className="link-dialog__label"
                        htmlFor="link-dialog-url"
                    >
                        {t('adminContent.editor.linkUrlLabel')}
                    </label>

                    <input
                        id="link-dialog-url"
                        className="form-input link-dialog__input"
                        type="text"
                        value={url}
                        placeholder={t(
                            'adminContent.editor.linkUrlPlaceholder',
                        )}
                        autoFocus
                        aria-invalid={invalid}
                        aria-describedby={
                            invalid ? 'link-dialog-error' : undefined
                        }
                        onChange={(event) =>
                            handleUrlChange(event.target.value)
                        }
                    />

                    {invalid && (
                        <p
                            id="link-dialog-error"
                            className="link-dialog__error"
                            role="alert"
                        >
                            {t('adminContent.editor.linkInvalidUrl')}
                        </p>
                    )}
                </div>

                <div className="link-dialog__actions">
                    {initialUrl && (
                        <button
                            type="button"
                            className="btn btn-danger link-dialog__remove"
                            onClick={onRemove}
                        >
                            {t('adminContent.editor.linkRemove')}
                        </button>
                    )}

                    <div className="link-dialog__actions-right">
                        <button
                            type="button"
                            className="btn btn-secondary"
                            onClick={onClose}
                        >
                            {t('adminContent.editor.linkCancel')}
                        </button>

                        <button
                            type="submit"
                            className="btn btn-primary"
                        >
                            {t('adminContent.editor.linkApply')}
                        </button>
                    </div>
                </div>
            </form>
        </Modal>
    )
}
