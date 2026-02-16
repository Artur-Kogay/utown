import type { FC, ReactNode } from 'react'
import styles from './AdminBaseButton.module.scss'
import clsx from 'clsx'

interface Props {
    children: ReactNode,
    isBlackTheme: boolean,
    fc?: () => void,
    disabled?: boolean,
    className: string
}


const AdminBaseButton: FC<Props> = ({isBlackTheme = false, disabled, fc, children, className}) => {
    return (    
        <button 
        className={clsx(className, styles.btn, isBlackTheme ? styles['btn--black'] : styles['btn--default'])}
        disabled={disabled}
        onClick={fc}
        >
            {children}
        </button>
    )
}

export default AdminBaseButton