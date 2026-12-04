
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import ErrorState from '../components/feedback/ErrorState'
import LoadingState from '../components/feedback/LoadingState'
import CandidateSkills from '../features/candidate/CandidateSkills'
import { useAuth } from '../features/auth/useAuth'
import {
  createCandidateProfile,
  getCandidateProfile,
  updateCandidateProfile,
} from '../features/candidate/candidate.api'
import {
  getRecruiterProfile,
  updateRecruiterProfile,
} from '../features/recruiter/recruiter.api'
import { useTranslation } from '../i18n/useTranslation'
import { ApiError } from '../services/api/apiError'
import type {
  CandidateProfile,
  CandidateProfileInput,
} from '../types/candidate'
import type { Language } from '../i18n'
import {
  maxLength,
  nonNegativeNumber,
  optional,
  required,
  validate,
  validDate,
} from '../validation/validators'
import type { ValidationError } from '../validation/validationTypes'
import './ProfilePage.css'

function formatNullable(
  value: string | null,
  notSpecified: string,
) {
  return value || notSpecified
}

function formatSalary(
  min: string | null,
  max: string | null,
  currency: string | null,
  language: Language,
  upTo: string,
  from: string,
  notSpecified: string,
) {
  if ((min === null && max === null) || !currency) {
    return notSpecified
  }

  const locale = language === 'nl' ? 'nl-NL' : 'en-US'

  const formatter = new Intl.NumberFormat(locale, {
    style: 'currency',
    currency,
    maximumFractionDigits: 0,
  })

  if (min === null) {
    return `${upTo} ${formatter.format(Number(max))}`
  }

  if (max === null) {
    return `${from} ${formatter.format(Number(min))}`
  }

  return `${formatter.format(Number(min))} – ${formatter.format(Number(max))}`
}

function formatDate(
  value: string | null,
  language: Language,
  notSpecified: string,
) {
  if (!value) {
    return notSpecified
  }

  const locale = language === 'nl' ? 'nl-NL' : 'en-GB'

  return new Intl.DateTimeFormat(locale, {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date(value))
}

function toInput(
  profile: CandidateProfile | null,
): CandidateProfileInput {
  if (!profile) {
    return {}
  }

  return {
    ...(profile.headline
      ? { headline: profile.headline }
      : {}),
    ...(profile.summary
      ? { summary: profile.summary }
      : {}),
    ...(profile.location
      ? { location: profile.location }
      : {}),
    ...(profile.salaryMin !== null
      ? { salaryMin: Number(profile.salaryMin) }
      : {}),
    ...(profile.salaryMax !== null
      ? { salaryMax: Number(profile.salaryMax) }
      : {}),
    ...(profile.currency
      ? { currency: profile.currency }
      : {}),
    ...(profile.availabilityDate
      ? { availabilityDate: profile.availabilityDate }
      : {}),
    ...(profile.remotePreference
      ? { remotePreference: profile.remotePreference }
      : {}),
  }
}

type CandidateField =
  | 'salaryMin'
  | 'salaryMax'
  | 'availabilityDate'

type AccountField = 'firstName' | 'lastName'

type RecruiterField = 'jobTitle'

type CandidateFormErrors = Partial<
  Record<CandidateField, ValidationError>
>

type AccountFormErrors = Partial<
  Record<AccountField, ValidationError>
>

type RecruiterFormErrors = Partial<
  Record<RecruiterField, ValidationError>
>

interface ProfileFormProps {
  value: CandidateProfileInput
  errors: CandidateFormErrors
  submitting: boolean
  submitLabel: string
  savingLabel: string
  cancelLabel: string
  onChange: (value: CandidateProfileInput) => void
  onClearError: (field: CandidateField) => void
  onSubmit: () => void
  onCancel?: () => void
}

type Translate = ReturnType<typeof useTranslation>['t']

function getValidationMessage(
  error: ValidationError,
  t: Translate,
): string {
  switch (error.code) {
    case 'required':
      return t('profile.validation.required')

    case 'minLength':
      return t('profile.validation.minLength')

    case 'maxLength':
      return t('profile.validation.maxLength')

    case 'negativeNumber':
    case 'invalidNumber':
      return t('profile.validation.invalidSalary')

    case 'invalidDate':
      return t('profile.validation.invalidDate')

    case 'salaryRange':
      return t('profile.validation.salaryRange')

    default:
      return t('profile.validation.invalidValue')
  }
}

function ProfileForm({
  value,
  errors,
  submitting,
  submitLabel,
  savingLabel,
  cancelLabel,
  onChange,
  onClearError,
  onSubmit,
  onCancel,
}: ProfileFormProps) {
  const { t } = useTranslation()

  return (
    <form
      className="profile-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <label>
        {t('profile.headline')}
        <input
          value={value.headline ?? ''}
          onChange={(event) =>
            onChange({
              ...value,
              headline: event.target.value,
            })
          }
        />
      </label>

      <label>
        {t('profile.summary')}
        <textarea
          value={value.summary ?? ''}
          onChange={(event) =>
            onChange({
              ...value,
              summary: event.target.value,
            })
          }
        />
      </label>

      <label>
        {t('common.location')}
        <input
          value={value.location ?? ''}
          onChange={(event) =>
            onChange({
              ...value,
              location: event.target.value,
            })
          }
        />
      </label>

      <div className="profile-form-row">
        <label>
          {t('profile.minimumSalary')}
          <input
            type="number"
            min="0"
            value={value.salaryMin ?? ''}
            aria-invalid={Boolean(errors.salaryMin)}
            aria-describedby={
              errors.salaryMin ? 'salary-min-error' : undefined
            }
            onChange={(event) => {
              onChange({
                ...value,
                salaryMin:
                  event.target.value === ''
                    ? undefined
                    : Number(event.target.value),
              })
              onClearError('salaryMin')
              onClearError('salaryMax')
            }}
          />
          {errors.salaryMin && (
            <span
              id="salary-min-error"
              className="profile-field-error"
            >
              {getValidationMessage(errors.salaryMin, t)}
            </span>
          )}
        </label>

        <label>
          {t('profile.maximumSalary')}
          <input
            type="number"
            min="0"
            value={value.salaryMax ?? ''}
            aria-invalid={Boolean(errors.salaryMax)}
            aria-describedby={
              errors.salaryMax ? 'salary-max-error' : undefined
            }
            onChange={(event) => {
              onChange({
                ...value,
                salaryMax:
                  event.target.value === ''
                    ? undefined
                    : Number(event.target.value),
              })
              onClearError('salaryMin')
              onClearError('salaryMax')
            }}
          />
          {errors.salaryMax && (
            <span
              id="salary-max-error"
              className="profile-field-error"
            >
              {getValidationMessage(errors.salaryMax, t)}
            </span>
          )}
        </label>
      </div>

      <label>
        {t('profile.currency')}
        <input
          value={value.currency ?? ''}
          onChange={(event) =>
            onChange({
              ...value,
              currency: event.target.value,
            })
          }
          placeholder="EUR"
        />
      </label>

      <label>
        {t('profile.availabilityDate')}
        <input
          type="date"
          value={value.availabilityDate?.slice(0, 10) ?? ''}
          aria-invalid={Boolean(errors.availabilityDate)}
          aria-describedby={
            errors.availabilityDate
              ? 'availability-date-error'
              : undefined
          }
          onChange={(event) => {
            onChange({
              ...value,
              availabilityDate:
                event.target.value || undefined,
            })
            onClearError('availabilityDate')
          }}
        />
        {errors.availabilityDate && (
          <span
            id="availability-date-error"
            className="profile-field-error"
          >
            {getValidationMessage(errors.availabilityDate, t)}
          </span>
        )}
      </label>

      <label>
        {t('profile.remotePreference')}
        <input
          value={value.remotePreference ?? ''}
          onChange={(event) =>
            onChange({
              ...value,
              remotePreference: event.target.value,
            })
          }
          placeholder="HYBRID"
        />
      </label>

      <div className="profile-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting ? savingLabel : submitLabel}
        </button>

        {onCancel && (
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onCancel}
            disabled={submitting}
          >
            {cancelLabel}
          </button>
        )}
      </div>
    </form>
  )
}

interface RecruiterProfileFormProps {
  accountForm: {
    firstName: string
    lastName: string
  }
  accountErrors: AccountFormErrors
  recruiterErrors: RecruiterFormErrors
  jobTitle: string
  submitting: boolean
  onAccountChange: (value: {
    firstName: string
    lastName: string
  }) => void
  onJobTitleChange: (value: string) => void
  onClearAccountError: (field: AccountField) => void
  onClearRecruiterError: (field: RecruiterField) => void
  onSubmit: () => void
  onCancel: () => void
}

function RecruiterProfileForm({
  accountForm,
  accountErrors,
  recruiterErrors,
  jobTitle,
  submitting,
  onAccountChange,
  onJobTitleChange,
  onClearAccountError,
  onClearRecruiterError,
  onSubmit,
  onCancel,
}: RecruiterProfileFormProps) {
  const { t } = useTranslation()

  return (
    <form
      className="profile-form"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit()
      }}
    >
      <div className="profile-form-section">
        <div>
          <p className="profile-eyebrow">
            {t('profile.account')}
          </p>

          <h2>
            {t('profile.accountInformation')}
          </h2>
        </div>

        <div className="profile-form-row">
          <label>
            {t('profile.firstName')}
            <input
              value={accountForm.firstName}
              maxLength={100}
              required
              aria-invalid={Boolean(accountErrors.firstName)}
              aria-describedby={
                accountErrors.firstName
                  ? 'recruiter-first-name-error'
                  : undefined
              }
              onChange={(event) => {
                onAccountChange({
                  ...accountForm,
                  firstName: event.target.value,
                })
                onClearAccountError('firstName')
              }}
            />
            {accountErrors.firstName && (
              <span
                id="recruiter-first-name-error"
                className="profile-field-error"
              >
                {getValidationMessage(accountErrors.firstName, t)}
              </span>
            )}
          </label>

          <label>
            {t('profile.lastName')}
            <input
              value={accountForm.lastName}
              maxLength={100}
              required
              aria-invalid={Boolean(accountErrors.lastName)}
              aria-describedby={
                accountErrors.lastName
                  ? 'recruiter-last-name-error'
                  : undefined
              }
              onChange={(event) => {
                onAccountChange({
                  ...accountForm,
                  lastName: event.target.value,
                })
                onClearAccountError('lastName')
              }}
            />
            {accountErrors.lastName && (
              <span
                id="recruiter-last-name-error"
                className="profile-field-error"
              >
                {getValidationMessage(accountErrors.lastName, t)}
              </span>
            )}
          </label>
        </div>
      </div>

      <div className="profile-form-section">
        <div>
          <p className="profile-eyebrow">
            {t('common.recruiter')}
          </p>

          <h2>
            {t('profile.recruiterInformation')}
          </h2>
        </div>

        <label>
          {t('profile.jobTitle')}
          <input
            id="recruiter-job-title"
            type="text"
            value={jobTitle}
            maxLength={150}
            required
            aria-invalid={Boolean(recruiterErrors.jobTitle)}
            aria-describedby={
              recruiterErrors.jobTitle
                ? 'recruiter-job-title-error'
                : undefined
            }
            onChange={(event) => {
              onJobTitleChange(event.target.value)
              onClearRecruiterError('jobTitle')
            }}
            placeholder={t('profile.jobTitlePlaceholder')}
          />
          {recruiterErrors.jobTitle && (
            <span
              id="recruiter-job-title-error"
              className="profile-field-error"
            >
              {getValidationMessage(recruiterErrors.jobTitle, t)}
            </span>
          )}
        </label>
      </div>

      <div className="profile-actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={submitting}
        >
          {submitting
            ? t('common.saving')
            : t('profile.saveProfile')}
        </button>

        <button
          type="button"
          className="btn btn-secondary"
          onClick={onCancel}
          disabled={submitting}
        >
          {t('common.cancel')}
        </button>
      </div>
    </form>
  )
}

function ProfilePage() {
  const { user, updateUser } = useAuth()
  const isDemo = user?.isDemo === true
  const { language, t } = useTranslation()

  const [candidateProfile, setCandidateProfile] =
    useState<CandidateProfile | null>(null)

  const [loading, setLoading] = useState(false)
  const [editing, setEditing] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState<string | null>(null)
  const [formValue, setFormValue] =
    useState<CandidateProfileInput>({})
  const [retryCount, setRetryCount] = useState(0)

  const [editingProfile, setEditingProfile] =
    useState(false)
  const [profileSubmitting, setProfileSubmitting] =
    useState(false)

  const [accountForm, setAccountForm] = useState({
    firstName: user?.firstName ?? '',
    lastName: user?.lastName ?? '',
  })

  const [jobTitle, setJobTitle] = useState('')
  const [recruiterLoading, setRecruiterLoading] =
    useState(false)
  const [recruiterError, setRecruiterError] =
    useState<string | null>(null)
  const [recruiterRetryCount, setRecruiterRetryCount] =
    useState(0)

  const [candidateErrors, setCandidateErrors] =
    useState<CandidateFormErrors>({})

  const [accountErrors, setAccountErrors] =
    useState<AccountFormErrors>({})

  const [recruiterErrors, setRecruiterErrors] =
    useState<RecruiterFormErrors>({})

  useEffect(() => {
    setAccountForm({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
    })
  }, [user])

  useEffect(() => {
    if (!user || user.role !== 'CANDIDATE') {
      return
    }

    let cancelled = false

    async function loadCandidateProfile() {
      setLoading(true)
      setError(null)

      try {
        const profile = await getCandidateProfile()

        if (!cancelled) {
          setCandidateProfile(profile)
          setFormValue(toInput(profile))
        }
      } catch (caught) {
        if (!cancelled) {
          if (
            caught instanceof ApiError &&
            caught.status === 404
          ) {
            setCandidateProfile(null)
            setFormValue({})
            setError(null)
          } else if (
            caught instanceof ApiError &&
            (caught.status === 401 ||
              caught.status === 403)
          ) {
            setError(t('profile.unauthorizedAccess'))
          } else if (
            caught instanceof ApiError &&
            caught.status === 500
          ) {
            setError(t('profile.serverLoadError'))
          } else if (
            caught instanceof ApiError &&
            caught.status === 0
          ) {
            setError(t('profile.connectionError'))
          } else {
            setError(t('profile.loadError'))
          }
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    void loadCandidateProfile()

    return () => {
      cancelled = true
    }
  }, [user, retryCount, t])

  useEffect(() => {
    if (!user || user.role !== 'RECRUITER') {
      return
    }

    let cancelled = false

    async function loadRecruiterProfile() {
      setRecruiterLoading(true)
      setRecruiterError(null)

      try {
        const profile = await getRecruiterProfile()

        if (!cancelled) {
          setJobTitle(profile.jobTitle ?? '')
        }
      } catch {
        if (!cancelled) {
          setRecruiterError(
            t('profile.recruiterLoadError'),
          )
        }
      } finally {
        if (!cancelled) {
          setRecruiterLoading(false)
        }
      }
    }

    void loadRecruiterProfile()

    return () => {
      cancelled = true
    }
  }, [user, recruiterRetryCount, t])

  function clearCandidateError(field: CandidateField) {
    setCandidateErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function clearAccountError(field: AccountField) {
    setAccountErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function clearRecruiterError(field: RecruiterField) {
    setRecruiterErrors((current) => {
      const next = { ...current }
      delete next[field]
      return next
    })
  }

  function validateCandidateForm(): boolean {
    const nextErrors: CandidateFormErrors = {}

    const minError = validate(
      formValue.salaryMin === undefined
        ? ''
        : String(formValue.salaryMin),
      [optional(nonNegativeNumber)],
    )

    const maxError = validate(
      formValue.salaryMax === undefined
        ? ''
        : String(formValue.salaryMax),
      [optional(nonNegativeNumber)],
    )

    const dateError = validate(
      formValue.availabilityDate?.slice(0, 10) ?? '',
      [optional(validDate)],
    )

    if (minError) {
      nextErrors.salaryMin = minError
    }

    if (maxError) {
      nextErrors.salaryMax = maxError
    }

    if (dateError) {
      nextErrors.availabilityDate = dateError
    }

    if (
      formValue.salaryMin !== undefined &&
      formValue.salaryMax !== undefined &&
      formValue.salaryMin > formValue.salaryMax
    ) {
      nextErrors.salaryMin = { code: 'salaryRange' }
      nextErrors.salaryMax = { code: 'salaryRange' }
    }

    setCandidateErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  function validateAccountForm(): boolean {
    const nextErrors: AccountFormErrors = {}

    const firstNameError = validate(accountForm.firstName, [
      required,
      maxLength(100),
    ])

    const lastNameError = validate(accountForm.lastName, [
      required,
      maxLength(100),
    ])

    if (firstNameError) {
      nextErrors.firstName = firstNameError
    }

    if (lastNameError) {
      nextErrors.lastName = lastNameError
    }

    setAccountErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  function validateRecruiterForm(): boolean {
    const nextErrors: RecruiterFormErrors = {}

    const jobTitleError = validate(
      jobTitle,
      [required, maxLength(150)],
    )

    if (jobTitleError) {
      nextErrors.jobTitle = jobTitleError
    }

    setRecruiterErrors(nextErrors)

    return Object.keys(nextErrors).length === 0
  }

  async function handleSubmit() {
    if (isDemo) return

    if (!validateCandidateForm()) {
      return
    }

    setSubmitting(true)
    setError(null)
    setSuccess(null)

    try {
      const profile = candidateProfile
        ? await updateCandidateProfile(formValue)
        : await createCandidateProfile(formValue)

      setCandidateProfile(profile)
      setFormValue(toInput(profile))
      setEditing(false)
      setCandidateErrors({})

      setSuccess(
        candidateProfile
          ? t('profile.profileUpdated')
          : t('profile.profileCreated'),
      )
    } catch (caught) {
      if (
        caught instanceof ApiError &&
        (caught.status === 401 ||
          caught.status === 403)
      ) {
        setError(t('profile.unauthorizedModify'))
      } else if (
        caught instanceof ApiError &&
        caught.status === 400
      ) {
        setError(t('profile.invalidInformation'))
      } else if (
        caught instanceof ApiError &&
        caught.status === 409
      ) {
        setError(t('profile.profileAlreadyExists'))
      } else if (
        caught instanceof ApiError &&
        caught.status === 422
      ) {
        setError(t('profile.processingError'))
      } else if (
        caught instanceof ApiError &&
        caught.status === 500
      ) {
        setError(t('profile.serverError'))
      } else if (
        caught instanceof ApiError &&
        caught.status === 0
      ) {
        setError(t('profile.connectionError'))
      } else {
        setError(
          candidateProfile
            ? t('profile.updateError')
            : t('profile.createError'),
        )
      }
    } finally {
      setSubmitting(false)
    }
  }

  async function handleProfileSubmit() {
    if (isDemo) return

    const accountIsValid = validateAccountForm()

    const recruiterIsValid =
      user?.role !== 'RECRUITER' || validateRecruiterForm()

    if (!accountIsValid || !recruiterIsValid) {
      return
    }

    setProfileSubmitting(true)
    setError(null)
    setSuccess(null)

    try {
      await updateUser(
        accountForm.firstName.trim(),
        accountForm.lastName.trim(),
      )
    } catch (caught) {
      if (
        caught instanceof ApiError &&
        (caught.status === 401 ||
          caught.status === 403)
      ) {
        setError(t('profile.unauthorizedModify'))
      } else if (
        caught instanceof ApiError &&
        caught.status === 400
      ) {
        setError(t('profile.invalidAccountInformation'))
      } else {
        setError(t('profile.accountUpdateError'))
      }

      setProfileSubmitting(false)
      return
    }

    if (user?.role === 'RECRUITER') {
      try {
        const profile = await updateRecruiterProfile({
          jobTitle: jobTitle.trim(),
        })

        setJobTitle(profile.jobTitle ?? '')
      } catch (caught) {
        if (
          caught instanceof ApiError &&
          (caught.status === 401 ||
            caught.status === 403)
        ) {
          setError(t('profile.unauthorizedModify'))
        } else if (
          caught instanceof ApiError &&
          caught.status === 400
        ) {
          setError(t('profile.invalidAccountInformation'))
        } else {
          setError(t('profile.recruiterUpdateError'))
        }

        setProfileSubmitting(false)
        return
      }
    }

    setEditingProfile(false)
    setAccountErrors({})
    setRecruiterErrors({})
    setSuccess(t('profile.profileUpdated'))
    setProfileSubmitting(false)
  }

  function startEditing() {
    if (isDemo) return

    setFormValue(toInput(candidateProfile))
    setCandidateErrors({})
    setError(null)
    setSuccess(null)
    setEditing(true)
  }

  function cancelEditing() {
    setFormValue(toInput(candidateProfile))
    setCandidateErrors({})
    setError(null)
    setSuccess(null)
    setEditing(false)
  }

  function startProfileEditing() {
    if (isDemo) return

    setAccountForm({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
    })

    setAccountErrors({})
    setRecruiterErrors({})
    setError(null)
    setSuccess(null)
    setEditingProfile(true)
  }

  function cancelProfileEditing() {
    setAccountForm({
      firstName: user?.firstName ?? '',
      lastName: user?.lastName ?? '',
    })

    setAccountErrors({})
    setRecruiterErrors({})
    setError(null)
    setSuccess(null)
    setEditingProfile(false)
  }

  return (
    <section className="profile-page">
      <Link to="/dashboard" className="back-link">
        {t('common.backToDashboard')}
      </Link>

      <div className="profile-header">
        <div>
          <p className="profile-eyebrow">MatchIT</p>
          <h1>{t('profile.title')}</h1>
        </div>
      </div>

      {success && (
        <p role="status">{success}</p>
      )}

      {user?.role === 'RECRUITER' ? (
        <section
          className="profile-section"
          aria-labelledby="account-heading"
        >
          {!editingProfile && (
            <div className="profile-section-header">
              <div>
                <p className="profile-eyebrow">
                  {t('profile.account')}
                </p>

                <h2 id="account-heading">
                  {t('profile.accountInformation')}
                </h2>
              </div>

              {!recruiterLoading &&
                !recruiterError &&
                (isDemo ? (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled
                    title={t('demo.profileEditDisabled')}
                  >
                    {t('profile.editProfile')}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={startProfileEditing}
                  >
                    {t('profile.editProfile')}
                  </button>
                ))}
            </div>
          )}

          {recruiterLoading && (
            <LoadingState
              message={t('profile.recruiterLoading')}
            />
          )}

          {recruiterError && !recruiterLoading && (
            <ErrorState
              title={t('profile.recruiterUnavailable')}
              message={recruiterError}
              onRetry={() => {
                setRecruiterError(null)
                setRecruiterRetryCount(
                  (current) => current + 1,
                )
              }}
            />
          )}

          {editingProfile &&
            !isDemo &&
            !recruiterLoading &&
            !recruiterError && (
              <RecruiterProfileForm
                accountForm={accountForm}
                accountErrors={accountErrors}
                recruiterErrors={recruiterErrors}
                jobTitle={jobTitle}
                submitting={profileSubmitting}
                onAccountChange={setAccountForm}
                onJobTitleChange={setJobTitle}
                onClearAccountError={clearAccountError}
                onClearRecruiterError={clearRecruiterError}
                onSubmit={() => void handleProfileSubmit()}
                onCancel={cancelProfileEditing}
              />
            )}

          {!editingProfile &&
            !recruiterLoading &&
            !recruiterError && (
              <>
                <dl className="profile-details">
                  <div>
                    <dt>{t('profile.firstName')}</dt>
                    <dd>{user?.firstName}</dd>
                  </div>

                  <div>
                    <dt>{t('profile.lastName')}</dt>
                    <dd>{user?.lastName}</dd>
                  </div>

                  <div>
                    <dt>{t('common.email')}</dt>
                    <dd>{user?.email}</dd>
                  </div>

                  <div>
                    <dt>{t('common.role')}</dt>
                    <dd>{user?.role}</dd>
                  </div>

                  <div>
                    <dt>{t('common.status')}</dt>
                    <dd>{user?.status}</dd>
                  </div>
                </dl>

                <div className="profile-subsection">
                  <div>
                    <p className="profile-eyebrow">
                      {t('common.recruiter')}
                    </p>

                    <h2>
                      {t('profile.recruiterInformation')}
                    </h2>
                  </div>

                  <dl className="profile-details">
                    <div>
                      <dt>{t('profile.jobTitle')}</dt>
                      <dd>
                        {formatNullable(
                          jobTitle || null,
                          t('common.notSpecified'),
                        )}
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="profile-subsection">
                  <div>
                    <p className="profile-eyebrow">
                      {t('dashboard.recruiter.company')}
                    </p>

                    <h2>
                      {t('dashboard.recruiter.manageCompany')}
                    </h2>
                  </div>

                  <Link
                    to="/recruiter/company"
                    className="btn btn-secondary"
                  >
                    {t('dashboard.recruiter.manageCompany')}
                  </Link>
                </div>
              </>
            )}
        </section>
      ) : (
        <section
          className="profile-section"
          aria-labelledby="account-heading"
        >
          <div className="profile-section-header">
            <div>
              <p className="profile-eyebrow">
                {t('profile.account')}
              </p>

              <h2 id="account-heading">
                {t('profile.accountInformation')}
              </h2>
            </div>

            {!editingProfile &&
              (isDemo ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled
                  title={t('demo.profileEditDisabled')}
                >
                  {t('profile.editProfile')}
                </button>
              ) : (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={startProfileEditing}
                >
                  {t('profile.editProfile')}
                </button>
              ))}
          </div>

          {editingProfile && !isDemo ? (
            <form
              className="profile-form"
              onSubmit={(event) => {
                event.preventDefault()
                void handleProfileSubmit()
              }}
            >
              <label>
                {t('profile.firstName')}
                <input
                  value={accountForm.firstName}
                  maxLength={100}
                  aria-invalid={Boolean(accountErrors.firstName)}
                  aria-describedby={
                    accountErrors.firstName
                      ? 'account-first-name-error'
                      : undefined
                  }
                  onChange={(event) => {
                    setAccountForm({
                      ...accountForm,
                      firstName: event.target.value,
                    })
                    clearAccountError('firstName')
                  }}
                />
                {accountErrors.firstName && (
                  <span
                    id="account-first-name-error"
                    className="profile-field-error"
                  >
                    {getValidationMessage(accountErrors.firstName, t)}
                  </span>
                )}
              </label>

              <label>
                {t('profile.lastName')}
                <input
                  value={accountForm.lastName}
                  maxLength={100}
                  aria-invalid={Boolean(accountErrors.lastName)}
                  aria-describedby={
                    accountErrors.lastName
                      ? 'account-last-name-error'
                      : undefined
                  }
                  onChange={(event) => {
                    setAccountForm({
                      ...accountForm,
                      lastName: event.target.value,
                    })
                    clearAccountError('lastName')
                  }}
                />
                {accountErrors.lastName && (
                  <span
                    id="account-last-name-error"
                    className="profile-field-error"
                  >
                    {getValidationMessage(accountErrors.lastName, t)}
                  </span>
                )}
              </label>

              <div className="profile-actions">
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={profileSubmitting}
                >
                  {profileSubmitting
                    ? t('common.saving')
                    : t('profile.saveProfile')}
                </button>

                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={cancelProfileEditing}
                  disabled={profileSubmitting}
                >
                  {t('common.cancel')}
                </button>
              </div>
            </form>
          ) : (
            <dl className="profile-details">
              <div>
                <dt>{t('profile.firstName')}</dt>
                <dd>{user?.firstName}</dd>
              </div>

              <div>
                <dt>{t('profile.lastName')}</dt>
                <dd>{user?.lastName}</dd>
              </div>

              <div>
                <dt>{t('common.email')}</dt>
                <dd>{user?.email}</dd>
              </div>

              <div>
                <dt>{t('common.role')}</dt>
                <dd>{user?.role}</dd>
              </div>

              <div>
                <dt>{t('common.status')}</dt>
                <dd>{user?.status}</dd>
              </div>
            </dl>
          )}

          {user?.role !== 'CANDIDATE' && error && (
            <ErrorState
              title={t('profile.profileUnavailable')}
              message={error}
              onRetry={() => setError(null)}
            />
          )}
        </section>
      )}

      {user?.role === 'CANDIDATE' && (
        <section
          className="profile-section"
          aria-labelledby="candidate-heading"
        >
          <div className="profile-section-header">
            <div>
              <p className="profile-eyebrow">
                {t('common.candidate')}
              </p>

              <h2 id="candidate-heading">
                {candidateProfile
                  ? t('profile.candidateProfile')
                  : t('profile.createCandidateProfile')}
              </h2>
            </div>

            {!loading &&
              !editing &&
              (isDemo ? (
                <button
                  type="button"
                  className="btn btn-secondary"
                  disabled
                  title={t('demo.profileEditDisabled')}
                >
                  {t('profile.editProfile')}
                </button>
              ) : (
                candidateProfile && (
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={startEditing}
                  >
                    {t('profile.editProfile')}
                  </button>
                )
              ))}
          </div>

          {loading && (
            <LoadingState message={t('profile.loading')} />
          )}

          {error && !loading && (
            <ErrorState
              title={t('profile.profileUnavailable')}
              message={error}
              onRetry={() => {
                setError(null)
                setRetryCount(
                  (current) => current + 1,
                )
              }}
            />
          )}

          {!loading && !isDemo && editing && (
            <ProfileForm
              value={formValue}
              errors={candidateErrors}
              submitting={submitting}
              submitLabel={t('profile.saveProfile')}
              savingLabel={t('common.saving')}
              cancelLabel={t('common.cancel')}
              onChange={setFormValue}
              onClearError={clearCandidateError}
              onSubmit={() => void handleSubmit()}
              onCancel={cancelEditing}
            />
          )}

          {!loading &&
            !editing &&
            candidateProfile && (
              <>
                <dl className="profile-details">
                  <div>
                    <dt>{t('profile.headline')}</dt>
                    <dd>
                      {formatNullable(
                        candidateProfile.headline,
                        t('common.notSpecified'),
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt>{t('profile.summary')}</dt>
                    <dd>
                      {formatNullable(
                        candidateProfile.summary,
                        t('common.notSpecified'),
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt>{t('common.location')}</dt>
                    <dd>
                      {formatNullable(
                        candidateProfile.location,
                        t('common.notSpecified'),
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt>{t('common.salary')}</dt>
                    <dd>
                      {formatSalary(
                        candidateProfile.salaryMin,
                        candidateProfile.salaryMax,
                        candidateProfile.currency,
                        language,
                        t('common.upTo'),
                        t('common.from'),
                        t('common.notSpecified'),
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt>{t('profile.remotePreference')}</dt>
                    <dd>
                      {formatNullable(
                        candidateProfile.remotePreference,
                        t('common.notSpecified'),
                      )}
                    </dd>
                  </div>

                  <div>
                    <dt>{t('profile.availability')}</dt>
                    <dd>
                      {formatDate(
                        candidateProfile.availabilityDate,
                        language,
                        t('common.notSpecified'),
                      )}
                    </dd>
                  </div>
                </dl>

                <CandidateSkills />
              </>
            )}

          {!isDemo &&
            !loading &&
            !editing &&
            !candidateProfile &&
            !error && (
              <ProfileForm
                value={formValue}
                errors={candidateErrors}
                submitting={submitting}
                submitLabel={t('profile.createProfile')}
                savingLabel={t('common.saving')}
                cancelLabel={t('common.cancel')}
                onChange={setFormValue}
                onClearError={clearCandidateError}
                onSubmit={() => void handleSubmit()}
              />
            )}
        </section>
      )}
    </section>
  )
}

export default ProfilePage
