export const USER_ROLES = [
    {
        id: 1,
        role: 'Client',
        value: 'CLIENT'
    },
    {
        id: 2,
        role: 'Admin',
        value: 'ADMIN'
    },
    {
        id: 3,
        role: 'Restaurateur',
        value: 'RESTAURATEUR'
    }
]

export const ROLE_REDIRECT: Record<string, string> = {
    CLIENT: '/utown/main',
    ADMIN: '/admin/clients',
    RESTAURATEUR: '/utbusiness/main'
}

export const PUBLIC_PATHS = ['/sign-in', '/sign-up', '/recover-password', '/unautorized']
