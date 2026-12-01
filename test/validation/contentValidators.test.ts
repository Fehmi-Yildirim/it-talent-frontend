import { describe, expect, it } from 'vitest'
import type { JSONContent } from '@tiptap/core'
import {
    hasMeaningfulContent,
    validateRichTextContent,
} from '../../src/validation/contentValidators'

describe('hasMeaningfulContent', () => {
    it('rejects an empty document', () => {
        const content: JSONContent = { type: 'doc', content: [] }

        expect(hasMeaningfulContent(content)).toBe(false)
    })

    it('rejects a document with an empty paragraph', () => {
        const content: JSONContent = {
            type: 'doc',
            content: [{ type: 'paragraph' }],
        }

        expect(hasMeaningfulContent(content)).toBe(false)
    })

    it('rejects whitespace-only text', () => {
        const content: JSONContent = {
            type: 'doc',
            content: [{
                type: 'paragraph',
                content: [{ type: 'text', text: '   ' }],
            }],
        }

        expect(hasMeaningfulContent(content)).toBe(false)
    })

    it('accepts text in a paragraph', () => {
        const content: JSONContent = {
            type: 'doc',
            content: [{
                type: 'paragraph',
                content: [{ type: 'text', text: 'Welkom' }],
            }],
        }

        expect(hasMeaningfulContent(content)).toBe(true)
    })

    it('accepts text in nested content', () => {
        const content: JSONContent = {
            type: 'doc',
            content: [{
                type: 'blockquote',
                content: [{
                    type: 'paragraph',
                    content: [{ type: 'text', text: 'Inhoud' }],
                }],
            }],
        }

        expect(hasMeaningfulContent(content)).toBe(true)
    })
})

describe('validateRichTextContent', () => {
    it('returns required for empty content', () => {
        expect(
            validateRichTextContent({ type: 'doc', content: [] }),
        ).toEqual({ code: 'required' })
    })

    it('passes when content contains text', () => {
        const content: JSONContent = {
            type: 'doc',
            content: [{
                type: 'paragraph',
                content: [{ type: 'text', text: 'Welkom' }],
            }],
        }

        expect(validateRichTextContent(content)).toBeUndefined()
    })
})
