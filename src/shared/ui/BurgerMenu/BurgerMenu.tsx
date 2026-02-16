import type { FC } from 'react'
import styles from './BurgerMenu.module.scss'
import clsx from 'clsx'

interface Props {
    isActive: boolean,
    handleBurgerMenu: () => void
}

const BurgerMenu: FC<Props> = ({isActive, handleBurgerMenu}) => {
  return (
<button className={clsx(styles['burger-menu'], isActive && styles.active)} onClick={handleBurgerMenu}>
    <span></span>
    <span></span>
    <span></span>
</button>

  )
}

export default BurgerMenu