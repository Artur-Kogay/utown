import { FilterTools } from '@/features'
import styles from './Toolbar.module.scss'
import type { FC } from 'react'

interface Props {
    title: string,
    isTools?: boolean
}

const Toolbar: FC<Props> = ({ title, isTools=true }) => {
    return (
        <section className={styles.toolbar}>
            <div className={styles.toolbar__left}>
                <h1 className={styles.title}>{title}</h1>
                <div className={styles.toolbar__left_links}>
                    <a href="#">Home</a>
                    <a href="#">Users</a>
                    <a href="#">Clients</a>
                </div>
            </div>
            {
                isTools && <div className={styles.toolbar__right}>
                    <FilterTools />
                </div>
            }
        </section>
    )
}

export default Toolbar