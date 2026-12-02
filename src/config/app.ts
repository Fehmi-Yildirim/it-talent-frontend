export const DEFAULT_CURRENCY = 'EUR' as const

export const DEFAULT_LANGUAGE = 'en' as const

export const SUPPORTED_LANGUAGES = ['en', 'nl'] as const

export type AppLanguage =
    (typeof SUPPORTED_LANGUAGES)[number]

export const APP_NAME = 'MatchIT' as const

export const ACCESS_TOKEN_KEY = 'matchit-access-token' as const