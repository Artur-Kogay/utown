import styles from './UtownLayout.module.scss';
import { UtownHeader, UtownNavBar } from "@/widgets"
import { Outlet } from "react-router"
import { useLocationStyles } from "../lib"
import { useEffect } from "react"
import { SplashScreen, useLoading } from "@/shared"

const UtownLayout = () => {
    const { headerStyles, layoutBg } = useLocationStyles()

    const { isLoading, startLoading, stopLoading } = useLoading();

    useEffect(() => {

        startLoading()
        const timeout = setTimeout(() => {
            stopLoading()
        }, 2000)

        return () => clearTimeout(timeout)

    }, [])

    if (isLoading) return <SplashScreen theme='blue' title='own' logoColor='white' />

    return (
        <div className={styles.layout} style={{ background: layoutBg }}>
            <UtownHeader {...headerStyles} />
            <Outlet />
            <UtownNavBar />
        </div>
    )
}

export default UtownLayout