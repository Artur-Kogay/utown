import type { FC } from 'react'
import {LinksList, Logo} from '@/shared'
import styles from './BurgerPanel.module.scss'
import clsx from 'clsx'

interface Props {
    linksData: {id: number, text: string, href: string}[],
    handleBurgerMenu: (e: React.MouseEvent<HTMLButtonElement | HTMLDivElement>) => void,
    isActive: boolean
}

const BurgerPanel: FC<Props> = ({isActive, linksData, handleBurgerMenu}) => {
  return (
    <aside className={clsx(styles['burger-panel'], isActive && styles.active)}>
        <div className={styles.bg} onClick={handleBurgerMenu}></div>
        <button className={styles.cross} onClick={handleBurgerMenu}>
            <span></span>
            <span></span>
        </button>
        <section className={styles['burger-panel_content']}>
            <header className={styles['burger-panel_header']}>
                <Logo color='black' text='.business' gap={0} className={styles.header_logo}/>
            </header>
                <LinksList linksData={linksData} className={styles.links}/>
        </section>
    </aside>
  )
}

export default BurgerPanel