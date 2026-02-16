import type { FC, ReactNode } from "react"
import styles from './Button.module.scss'
import clsx from "clsx"

interface Props {
    children: ReactNode,
    isTheme: boolean,
    fc?: () => void,
    disabled?: boolean
}

const Button: FC<Props> = ({ children, isTheme, fc, disabled }) => {
    return (
        <button 
        className={clsx(styles.btn, isTheme ? styles['btn--sky'] : styles['btn--default'])}
        disabled={disabled}
        onClick={fc}
        >
            {children}
        </button>
    )
}

export default Button