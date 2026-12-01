import {
    useEffect,
    useId,
    useRef,
} from 'react'
import type { ReactNode } from 'react'
import { createPortal } from 'react-dom'
import './Modal.css'

interface ModalProps {
    open: boolean
    onClose: () => void
    title: string
    children: ReactNode
    closeLabel: string
}

function Modal({
    open,
    onClose,
    title,
    children,
    closeLabel,
}: ModalProps) {
    const modalRef = useRef<HTMLDivElement>(null)
    const previousActiveElement = useRef<HTMLElement | null>(null)
    const onCloseRef = useRef(onClose)
    const titleId = useId()

    useEffect(() => {
        onCloseRef.current = onClose
    }, [onClose])

    useEffect(() => {
        if (!open) return

        previousActiveElement.current =
            document.activeElement instanceof HTMLElement
                ? document.activeElement
                : null

        const previousOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'

        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                event.preventDefault()
                onCloseRef.current()
                return
            }

            if (event.key !== 'Tab' || !modalRef.current) return

            const focusableElements =
                modalRef.current.querySelectorAll<HTMLElement>(
                    'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled), a[href], [tabindex]:not([tabindex="-1"])',
                )

            if (focusableElements.length === 0) {
                event.preventDefault()
                modalRef.current.focus()
                return
            }

            const firstElement = focusableElements[0]
            const lastElement = focusableElements[focusableElements.length - 1]

            if (
                event.shiftKey &&
                document.activeElement === firstElement
            ) {
                event.preventDefault()
                lastElement.focus()
            } else if (
                !event.shiftKey &&
                document.activeElement === lastElement
            ) {
                event.preventDefault()
                firstElement.focus()
            }
        }

        document.addEventListener('keydown', handleKeyDown)

        requestAnimationFrame(() => {
            const firstFocusableElement =
                modalRef.current?.querySelector<HTMLElement>(
                    'button:not(:disabled), input:not(:disabled), textarea:not(:disabled), select:not(:disabled)',
                )

            if (firstFocusableElement) {
                firstFocusableElement.focus()
            } else {
                modalRef.current?.focus()
            }
        })

        return () => {
            document.body.style.overflow = previousOverflow
            document.removeEventListener('keydown', handleKeyDown)

            previousActiveElement.current?.focus()
            previousActiveElement.current = null
        }
    }, [open])

    if (!open) return null

    return createPortal(
        <div
            className="modal__backdrop"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) {
                    onCloseRef.current()
                }
            }}
        >
            <div
                ref={modalRef}
                className="modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                tabIndex={-1}
            >
                <header className="modal__header">
                    <h2 id={titleId} className="modal__title">
                        {title}
                    </h2>

                    <button
                        type="button"
                        className="modal__close"
                        aria-label={closeLabel}
                        onClick={() => onCloseRef.current()}
                    >
                        ×
                    </button>
                </header>

                <div className="modal__content">
                    {children}
                </div>
            </div>
        </div>,
        document.body,
    )
}

export default Modal
