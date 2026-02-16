import { ProtectedRoute } from '../providers/ProtectedRoute';
import { createBrowserRouter } from "react-router";
import {
    UnautorizedPage,
    RegistrationPage,
    VerificationCodePage,
    LoginPage,
    RecoverPasswordPage,
    UtownMainPage,
    UtownProfilePage,
    UtownFavouritesPage,
    UtownAccountSettings,
    UtownEditUserInfoPage,
    UtownUpdatePasswordPage,
    UtownInformationPage,
    UtownContactSupportPage,
    UtbusinessMainPage,
    WorkingHoursPage,
    EditWorkingHoursPage,
    UtbusinessMenuPage,
    EditMenuPage,
    CategoriesDishesPage,
    AdminClientPage,
    AdminEstablishmentsPage,
    AdminPositionsPage,
    AdminCategoriesPage,
    AdminAddCategory,
    AdminAddEstablishmentsPage,
} from "@/pages";
import App from "../App";
import { AdminLayout, UtbusinessLayout, UtownLayout } from '../layouts';


export const router = createBrowserRouter([
    {
        path: '/',
        Component: App,
        children: [
            {
                path: 'unautorized',
                Component: UnautorizedPage,

            },
            {
                path: 'sign-up',
                Component: RegistrationPage
            },
            {
                path: 'sign-in',
                Component: LoginPage,
            },
            {
                path: 'recover-password',
                children: [
                    {
                        index: true,
                        Component: RecoverPasswordPage,
                    },
                    {
                        path: 'verification-code',
                        Component: VerificationCodePage
                    }
                ]
            },
            {
                path: 'utown',
                element: (
                    <ProtectedRoute allowedRole="CLIENT">
                        <UtownLayout />
                    </ProtectedRoute>
                ),
                children: [
                    { path: 'main', Component: UtownMainPage },
                    { path: 'favourites', Component: UtownFavouritesPage },
                    {
                        path: 'profile',
                        children: [
                            {
                                index: true,
                                Component: UtownProfilePage,
                            },
                            {
                                path: 'information',
                                Component: UtownInformationPage
                            },
                            {
                                path: 'contact-support',
                                Component: UtownContactSupportPage
                            },
                            {
                                path: 'account-settings',
                                children: [
                                    {
                                        index: true,
                                        Component: UtownAccountSettings,
                                    },
                                    {
                                        path: 'edit',
                                        Component: UtownEditUserInfoPage
                                    },
                                    {
                                        path: 'update-password',
                                        Component: UtownUpdatePasswordPage
                                    },

                                ]
                            },
                        ]
                    },
                ]
            },
            {
                path: 'utbusiness',
                element:
                    <ProtectedRoute allowedRole='RESTAURATEUR'>
                        <UtbusinessLayout />
                    </ProtectedRoute>,
                children: [
                    {
                        path: 'main',
                        Component: UtbusinessMainPage
                    },
                    {
                        path: 'working-hours',
                        children: [
                            {
                                index: true,
                                Component: WorkingHoursPage,
                            },
                            {
                                path: ':title/edit',
                                Component: EditWorkingHoursPage
                            }
                        ]
                    },
                    {
                        path: 'menu',
                        children: [
                            {
                                index: true,
                                Component: UtbusinessMenuPage
                            },
                            {
                                path: 'edit',
                                children: [
                                    {
                                        index: true,
                                        Component: EditMenuPage
                                    },
                                    {
                                        path: 'categories',
                                        children: [
                                            {
                                                index: true,
                                                Component: CategoriesDishesPage
                                            },
                                        ]
                                    }
                                ]
                            },

                        ],
                    }
                ]
            },
            {
                path: 'admin',
                element: 
                <ProtectedRoute allowedRole='ADMIN'>
                    <AdminLayout />
                </ProtectedRoute>,
                children: [
                    {
                        path: 'clients',
                        Component: AdminClientPage
                    },
                    {
                        path: 'establishments',
                        children: [
                            {
                                index: true,
                                Component: AdminEstablishmentsPage
                            },
                            {
                                path: 'add',
                                Component: AdminAddEstablishmentsPage
                            },
                            {
                                path: 'positions',
                                Component: AdminPositionsPage
                            },
                            {
                                path: 'categories',
                                children: [
                                    {
                                        index: true,
                                        Component: AdminCategoriesPage,
                                    },
                                    {
                                        path: 'add',
                                        Component: AdminAddCategory
                                    },
                                ]
                            },
                        ]
                    },
                ]
            }
        ]
    }
])