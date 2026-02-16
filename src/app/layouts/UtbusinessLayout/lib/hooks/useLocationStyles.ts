import { useMemo } from "react"
import { useLocation } from "react-router"
import { layoutStylesConfig } from "../config/layoutStylesConfig"
import type { ILocationStyles } from "../types/ILocationStyles"

export const useLocationStyles = (): ILocationStyles => {
    const location = useLocation()
    const path = location.pathname

    return useMemo(() => {
        if (layoutStylesConfig[path]) return layoutStylesConfig[path]

        const base = layoutStylesConfig["/utbusiness/main"]

        return {
            ...base,
            headerStyles: {
                ...base.headerStyles,
                isBtnBack: true
            }
        }
    }, [path])
}
