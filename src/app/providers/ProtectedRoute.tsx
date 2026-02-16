import { type RootState } from '@/app/store/store';
import { ROLE_REDIRECT } from '@/shared';
import type { FC, ReactNode } from 'react';
import { useSelector } from "react-redux"
import { Navigate, useLocation } from 'react-router';


interface Props {
    allowedRole: string,
    children: ReactNode
}

export const ProtectedRoute: FC<Props> = ({ allowedRole, children }) => {
    const location = useLocation()

    const currentUserRole = useSelector((state: RootState) => state.user.roles[0])
    

    if (!currentUserRole) return null
    

    if (allowedRole !== currentUserRole) {
        const redirectPath = ROLE_REDIRECT[currentUserRole]
        if(location.pathname !== redirectPath) {
            return <Navigate to={redirectPath} replace/>
        }
    }

    return <>{children}</>
}