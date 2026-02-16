import { useState, type FC } from 'react'
import styles from './DropDown.module.scss'
import { DropDownArrow } from '../../assets'
import { Collapse } from '@chakra-ui/react'
import { Link, useLocation } from 'react-router'
import clsx from 'clsx'
import type { IDropDownData } from '../../lib'

interface Props {
    title: string
    data: IDropDownData[]
}

const DropDown: FC<Props> = ({ title, data }) => {
    const [open, setOpen] = useState<Record<string, boolean>>({})
    const location = useLocation()

    const toggle = (key: string) => {
        setOpen(prev => ({ ...prev, [key]: !prev[key] }))
    }

    return (
        <section className={styles.drop__down}>

            <button onClick={() => toggle(title)}>
                <span className={clsx(styles.arrow, open[title] && styles.active__arrow)}><DropDownArrow /></span>
                {title}
            </button>

            <Collapse className={styles.collapse} in={open[title]}>
                {data.map(({ href, text, options }) =>
                    options ? (
                        <div key={text}>
                            <button
                                className={styles.sub__btn}
                                onClick={() => toggle(text)}
                            >
                                {text}
                                <span className={clsx(styles.arrow, open[text] && styles.active__arrow)}><DropDownArrow /></span>
                            </button>

                            <Collapse in={open[text]} className={styles.sub__list}>
                                {options.map(opt => (
                                    <Link
                                        key={opt.href}
                                        to={opt.href}
                                        className={location.pathname === opt.href ? styles.active__link : ""}
                                    >
                                        {opt.text}
                                    </Link>
                                ))}
                            </Collapse>
                        </div>
                    ) : (
                        <Link
                            key={text}
                            to={href}
                            className={location.pathname === href ? styles.active__link : ""}
                        >
                            {text}
                        </Link>
                    )
                )}
            </Collapse>

        </section>
    )
}

export default DropDown
