import { useEffect, useState } from 'react'
import { EditorContent, useEditor, useEditorState } from '@tiptap/react'
import type { JSONContent } from '@tiptap/core'
import type { ReactNode } from 'react'
import {
    Bold,
    Code,
    Italic,
    Link as LinkIcon,
    List,
    ListOrdered,
    Minus,
    Quote,
    Redo2,
    Strikethrough,
    Underline as UnderlineIcon,
    Undo2,
} from 'lucide-react'
import StarterKit from '@tiptap/starter-kit'
import Link from '@tiptap/extension-link'
import Underline from '@tiptap/extension-underline'
import Placeholder from '@tiptap/extension-placeholder'
import { useTranslation } from '../../../i18n/useTranslation'
import LinkDialog from './LinkDialog'
import './CmsRichTextEditor.css'

interface CmsRichTextEditorProps {
    value: JSONContent | null
    onChange: (value: JSONContent) => void
    onBlur?: (value: JSONContent) => void
    invalid?: boolean
    disabled?: boolean
}

interface ToolbarButtonProps {
    label: string
    active?: boolean
    toggle?: boolean
    disabled?: boolean
    onClick: () => void
    children: ReactNode
}

const emptyContent: JSONContent = {
    type: 'doc',
    content: [{ type: 'paragraph' }],
}

const iconSize = 17

function ToolbarButton({
    label,
    active = false,
    toggle = false,
    disabled = false,
    onClick,
    children,
}: ToolbarButtonProps) {
    return (
        <button
            type="button"
            className={`rich-text-toolbar__button${active ? ' is-active' : ''}`}
            aria-label={label}
            aria-pressed={toggle ? active : undefined}
            title={label}
            disabled={disabled}
            onMouseDown={(event) => event.preventDefault()}
            onClick={onClick}
        >
            {children}
        </button>
    )
}

export default function CmsRichTextEditor({
    value,
    onChange,
    onBlur,
    invalid = false,
    disabled = false,
}: CmsRichTextEditorProps) {
    const { t } = useTranslation()
    const [linkDialogOpen, setLinkDialogOpen] = useState(false)
    const [linkUrl, setLinkUrl] = useState('')

    const editor = useEditor({
        immediatelyRender: false,
        extensions: [
            StarterKit.configure({
                heading: { levels: [2, 3] },
                codeBlock: false,
                link: false,
                underline: false,
            }),
            Underline,
            Link.configure({
                openOnClick: false,
                autolink: true,
                defaultProtocol: 'https',
            }),
            Placeholder.configure({
                placeholder: t('adminContent.editor.placeholder'),
            }),
        ],
        content: value ?? emptyContent,
        editable: !disabled,
        editorProps: {
            handleKeyDown: (view, event) => {
                if (event.key !== 'Enter' || event.shiftKey) {
                    return false
                }

                // Laat Tiptap eerst de standaard Enter-afhandeling uitvoeren.
                // De actieve marks worden daarna gewist voor de nieuwe invoer.
                requestAnimationFrame(() => {
                    const { state, dispatch } = view
                    const { from, to } = state.selection

                    if (from === to) {
                        const tr = state.tr
                            .removeStoredMark(state.schema.marks.bold)
                            .removeStoredMark(state.schema.marks.italic)
                            .removeStoredMark(state.schema.marks.underline)
                            .removeStoredMark(state.schema.marks.strike)
                            .removeStoredMark(state.schema.marks.code)

                        dispatch(tr)
                    }
                })

                return false
            },
        },
        onUpdate: ({ editor: currentEditor }) => {
            onChange(currentEditor.getJSON())
        },
        onBlur: ({ editor: currentEditor }) => {
            onBlur?.(currentEditor.getJSON())
        },
    })

    const editorState = useEditorState({
        editor,
        selector: ({ editor }) => ({
            isBold: editor?.isActive('bold') ?? false,
            isItalic: editor?.isActive('italic') ?? false,
            isUnderline: editor?.isActive('underline') ?? false,
            isStrike: editor?.isActive('strike') ?? false,
            isCode: editor?.isActive('code') ?? false,
        }),
    })

    useEffect(() => {
        if (!editor) return
        editor.setEditable(!disabled)
    }, [editor, disabled])

    if (!editor) {
        return (
            <div className="cms-editor">
                {t('adminContent.editor.loading')}
            </div>
        )
    }

    const openLinkDialog = () => {
        const currentHref = editor.getAttributes('link').href as
            | string
            | undefined

        setLinkUrl(currentHref ?? '')
        setLinkDialogOpen(true)
    }

    const applyLink = (href: string) => {
        editor.chain().focus().setLink({ href }).run()
        setLinkDialogOpen(false)
    }

    const removeLink = () => {
        editor.chain().focus().unsetLink().run()
        setLinkDialogOpen(false)
    }

    return (
        <>
            <div
                className={[
                    'cms-editor',
                    disabled ? 'cms-editor--disabled' : '',
                    invalid ? 'cms-editor--invalid' : '',
                ]
                    .filter(Boolean)
                    .join(' ')}
                aria-invalid={invalid}
            >
                <div
                    className="rich-text-toolbar"
                    role="toolbar"
                    aria-label="Tekstopmaak"
                >
                    <div className="rich-text-toolbar__group">
                        <ToolbarButton
                            label={t('adminContent.editor.heading2')}
                            active={editor.isActive('heading', { level: 2 })}
                            toggle
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().toggleHeading({ level: 2 }).run()
                            }
                        >
                            H2
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.heading3')}
                            active={editor.isActive('heading', { level: 3 })}
                            toggle
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().toggleHeading({ level: 3 }).run()
                            }
                        >
                            H3
                        </ToolbarButton>
                    </div>

                    <div className="rich-text-toolbar__group">
                        <ToolbarButton
                            label={t('adminContent.editor.bold')}
                            active={editorState?.isBold ?? false}
                            toggle
                            disabled={disabled}
                            onClick={() => editor.chain().focus().toggleBold().run()}
                        >
                            <Bold size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.italic')}
                            active={editorState?.isItalic ?? false}
                            toggle
                            disabled={disabled}
                            onClick={() => editor.chain().focus().toggleItalic().run()}
                        >
                            <Italic size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.underline')}
                            active={editor.isActive('underline')}
                            toggle
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().toggleUnderline().run()
                            }
                        >
                            <UnderlineIcon size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.strike')}
                            active={editor.isActive('strike')}
                            toggle
                            disabled={disabled}
                            onClick={() => editor.chain().focus().toggleStrike().run()}
                        >
                            <Strikethrough size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.code')}
                            active={editor.isActive('code')}
                            toggle
                            disabled={disabled}
                            onClick={() => editor.chain().focus().toggleCode().run()}
                        >
                            <Code size={iconSize} aria-hidden="true" />
                        </ToolbarButton>
                    </div>

                    <div className="rich-text-toolbar__group">
                        <ToolbarButton
                            label={t('adminContent.editor.bulletList')}
                            active={editor.isActive('bulletList')}
                            toggle
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().toggleBulletList().run()
                            }
                        >
                            <List size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.orderedList')}
                            active={editor.isActive('orderedList')}
                            toggle
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().toggleOrderedList().run()
                            }
                        >
                            <ListOrdered size={iconSize} aria-hidden="true" />
                        </ToolbarButton>
                    </div>

                    <div className="rich-text-toolbar__group">
                        <ToolbarButton
                            label={t('adminContent.editor.blockquote')}
                            active={editor.isActive('blockquote')}
                            toggle
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().toggleBlockquote().run()
                            }
                        >
                            <Quote size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.link')}
                            active={editor.isActive('link')}
                            toggle
                            disabled={disabled}
                            onClick={openLinkDialog}
                        >
                            <LinkIcon size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label={t('adminContent.editor.horizontalRule')}
                            disabled={disabled}
                            onClick={() =>
                                editor.chain().focus().setHorizontalRule().run()
                            }
                        >
                            <Minus size={iconSize} aria-hidden="true" />
                        </ToolbarButton>
                    </div>

                    <div className="rich-text-toolbar__group rich-text-toolbar__group--right">
                        <ToolbarButton
                            label="Ongedaan maken"
                            disabled={disabled || !editor.can().undo()}
                            onClick={() => editor.chain().focus().undo().run()}
                        >
                            <Undo2 size={iconSize} aria-hidden="true" />
                        </ToolbarButton>

                        <ToolbarButton
                            label="Opnieuw uitvoeren"
                            disabled={disabled || !editor.can().redo()}
                            onClick={() => editor.chain().focus().redo().run()}
                        >
                            <Redo2 size={iconSize} aria-hidden="true" />
                        </ToolbarButton>
                    </div>
                </div>

                <EditorContent editor={editor} />
            </div>

            <LinkDialog
                open={linkDialogOpen}
                initialUrl={linkUrl}
                onApply={applyLink}
                onRemove={removeLink}
                onClose={() => setLinkDialogOpen(false)}
            />
        </>
    )
}
