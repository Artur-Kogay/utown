import { useMemo } from "react"
import { useLocation } from "react-router"
import { layoutStylesConfig } from "../config/layoutStylesConfig"
import type { ILocationStyles } from "../types/ILocationStyles"

export const useLocationStyles = (): ILocationStyles => {
    const location = useLocation()

    return useMemo(() => {
        if (layoutStylesConfig[location.pathname]) return layoutStylesConfig[location.pathname];

        const basePath = '/' + location.pathname.split('/').slice(1, 3).join('/');
        return layoutStylesConfig[basePath] || { headerStyles: {}, layoutBg: 'white' }
    }, [location.pathname])
}