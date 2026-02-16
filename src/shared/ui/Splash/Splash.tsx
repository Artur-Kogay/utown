import type { FC, ReactNode } from "react"
import styles from './Splash.module.scss'
import {splashVectorTop, splashVectorBottom, splashVectorMiddle} from '../../assets'
import clsx from "clsx"

interface Props {
    children: ReactNode,
    theme: 'blue' | 'dark'
}

const Splash: FC<Props> = ({children, theme}) => {
  return (
    <div className={clsx(styles.splash, theme === 'dark' && styles['splash-dark'])} >
        <img src={splashVectorTop} className={clsx(styles['vector'], styles['vector--top'])} alt="vector" />
        <img src={splashVectorBottom} className={clsx(styles['vector'], styles['vector--bottom'])} alt="vector" />
        <img src={splashVectorMiddle} className={clsx(styles['vector'], styles['vector--middle'])} alt="vector" />
        {children}
    </div>
  )
}

export default Splash