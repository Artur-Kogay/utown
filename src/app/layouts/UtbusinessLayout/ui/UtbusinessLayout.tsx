import { UtbusinessHeader } from '@/widgets'
import styles from './UtbusinessLayout.module.scss'
import { linksData, useLocationStyles } from '../lib';
import { SplashScreen, useLoading } from '@/shared';
import { Outlet } from 'react-router';
import { useEffect, useState } from 'react';
import {BurgerPanel} from '@/widgets';

const UtbusinessLayout = () => {
    const { headerStyles, layoutBg } = useLocationStyles()
    const [isActiveBurger, setIsActiveBurger] = useState<boolean>(false)

    const handleBurgerMenu = (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>): void => {
        e.stopPropagation();
        setIsActiveBurger(prev => !prev)
    }

    const { isLoading, startLoading, stopLoading } = useLoading();

    useEffect(() => {
        startLoading()
        const timeout = setTimeout(() => {
            stopLoading()
        }, 2000)

        return () => clearTimeout(timeout)

    }, [])

    if (isLoading) return <SplashScreen theme='dark' title='.BUSINESS' logoColor='white' titleClassName={styles.splashScreenTitle} />

  return (
        <div className={styles.layout} style={{ background: layoutBg }}>
            <UtbusinessHeader {...headerStyles} titleClassName={styles['header-title']} isActiveBurger={isActiveBurger} handleBurgerMenu={handleBurgerMenu}/>
            <BurgerPanel isActive={isActiveBurger} handleBurgerMenu={handleBurgerMenu} linksData={linksData}/>
            <Outlet />
        </div>
  )
}

export default UtbusinessLayout