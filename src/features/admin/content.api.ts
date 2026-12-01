import { apiClient } from '../../services/api/apiClient'

export type ContentLocale = 'nl' | 'en'

export type ContentStatus =
    | 'DRAFT'
    | 'PUBLISHED'
    | 'PRIVATE'
    | 'ARCHIVED'

export interface ContentTranslation {
    id: string
    pageId: string
    locale: ContentLocale
    slug: string
    title: string | null
    content: Record<string, unknown> | null
    status: ContentStatus
    publishedAt: string | null
    updatedAt: string
}

export interface ContentPage {
    id: string
    createdAt: string
    updatedAt: string
    translations: ContentTranslation[]
}

export interface CreateContentRequest {
    title: string
    locale: ContentLocale
    content: Record<string, unknown>
}

export interface UpdateContentTranslationRequest {
    title?: string
    content?: Record<string, unknown>
    status?: ContentStatus
}

export interface UpdateContentStatusRequest {
    status: ContentStatus
}

export interface PublicContentPage {
    locale: ContentLocale
    title: string
    content: Record<string, unknown>
    publishedAt: string
}

const adminContentEndpoint = '/admin/content'

export async function getContentPages(): Promise<ContentPage[]> {
    return apiClient.get<ContentPage[]>(adminContentEndpoint)
}

export async function getContentPage(id: string): Promise<ContentPage> {
    return apiClient.get<ContentPage>(`${adminContentEndpoint}/${id}`)
}

export async function createContentPage(
    data: CreateContentRequest,
): Promise<Omit<ContentPage, 'translations'>> {
    return apiClient.post<Omit<ContentPage, 'translations'>>(
        adminContentEndpoint,
        data,
    )
}

export async function updateContentTranslation(
    id: string,
    locale: ContentLocale,
    data: UpdateContentTranslationRequest,
): Promise<ContentTranslation> {
    return apiClient.patch<ContentTranslation>(
        `${adminContentEndpoint}/${id}/translations/${locale}`,
        data,
    )
}

export async function updateContentStatus(
    id: string,
    locale: ContentLocale,
    data: UpdateContentStatusRequest,
): Promise<ContentTranslation> {
    return apiClient.patch<ContentTranslation>(
        `${adminContentEndpoint}/${id}/translations/${locale}/status`,
        data,
    )
}

export async function publishContentTranslation(
    id: string,
    locale: ContentLocale,
): Promise<ContentTranslation> {
    return updateContentStatus(id, locale, { status: 'PUBLISHED' })
}

export async function unpublishContentTranslation(
    id: string,
    locale: ContentLocale,
): Promise<ContentTranslation> {
    return updateContentStatus(id, locale, { status: 'DRAFT' })
}

export async function deleteContentTranslation(
    id: string,
    locale: ContentLocale,
): Promise<void> {
    return apiClient.delete<void>(
        `${adminContentEndpoint}/${id}/translations/${locale}`,
    )
}

export async function deleteContentPage(id: string): Promise<void> {
    return apiClient.delete<void>(`${adminContentEndpoint}/${id}`)
}

export async function getPublicContentPage(
    slug: string,
    locale: ContentLocale,
    options?: { trackLoading?: boolean },
): Promise<PublicContentPage> {
    const endpoint = `/content/${encodeURIComponent(slug)}/${locale}`

    if (options?.trackLoading === false) {
        return apiClient.getQuietly<PublicContentPage>(endpoint)
    }

    return apiClient.get<PublicContentPage>(endpoint)
}
