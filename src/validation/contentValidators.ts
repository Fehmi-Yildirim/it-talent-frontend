import type { JSONContent } from '@tiptap/core'
import type { ValidationError } from './validationTypes'

export function hasMeaningfulContent(
    content: JSONContent,
): boolean {
    if (content.text?.trim()) {
        return true
    }

    return content.content?.some(hasMeaningfulContent) ?? false
}

export function validateRichTextContent(
    content: JSONContent,
): ValidationError | undefined {
    if (!hasMeaningfulContent(content)) {
        return { code: 'required' }
    }

    return undefined
}
