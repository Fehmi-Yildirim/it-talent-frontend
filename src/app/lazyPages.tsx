import { lazy } from 'react'

export const RegisterPage = lazy(() => import('../pages/RegisterPage'))

export const CandidateJobsPage = lazy(
    () => import('../pages/CandidateJobsPage').then((module) => ({
        default: module.CandidateJobsPage,
    })),
)

export const CandidateJobDetailsPage = lazy(
    () => import('../pages/CandidateJobDetailsPage'),
)

export const CandidateJobApplicationPage = lazy(
    () => import('../pages/CandidateJobApplicationPage'),
)

export const CandidateApplicationsPage = lazy(
    () => import('../pages/CandidateApplicationsPage'),
)

export const CandidateApplicationDetailsPage = lazy(
    () => import('../pages/CandidateApplicationDetailsPage'),
)

export const DashboardPage = lazy(
    () => import('../pages/DashboardPage'),
)

export const ProfilePage = lazy(
    () => import('../pages/ProfilePage'),
)

export const CompanyManagement = lazy(
    () => import('../pages/CompanyManagement'),
)

export const RecruiterJobsPage = lazy(
    () => import('../pages/RecruiterJobsPage'),
)

export const RecruiterJobFormPage = lazy(
    () => import('../pages/RecruiterJobFormPage'),
)

export const RecruiterJobDetailsPage = lazy(
    () => import('../pages/RecruiterJobDetailsPage'),
)

export const RecruiterMatchesPage = lazy(
    () => import('../pages/RecruiterMatchesPage'),
)

export const RecruiterApplicationsPage = lazy(
    () => import('../pages/RecruiterApplicationsPage'),
)

export const RecruiterApplicationDetailsPage = lazy(
    () => import('../pages/RecruiterApplicationDetailsPage'),
)

export const AdminUsersPage = lazy(
    () => import('../pages/AdminUsersPage'),
)

export const AdminSkillsPage = lazy(
    () => import('../pages/AdminSkillsPage'),
)

export const AdminContentPage = lazy(
    () => import('../features/admin/content/AdminContentPage'),
)

export const AdminContentNewPage = lazy(
    () => import('../features/admin/content/AdminContentNewPage'),
)

export const AdminContentPreviewPage = lazy(
    () => import('../features/admin/content/AdminContentPreviewPage'),
)

export const ContentPage = lazy(
    () => import('../pages/ContentPage')
)

export const AdminContentEditPage = lazy(
    () => import('../features/admin/content/AdminContentEditPage'),
)

export const CandidateMatchesPage = lazy(
    () => import('../pages/CandidateMatchesPage'),
)