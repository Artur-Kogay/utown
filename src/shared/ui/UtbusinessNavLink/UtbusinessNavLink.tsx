import { useNavigate } from 'react-router'
import styles from './UtbusinessNavLink.module.scss'
import type { FC } from 'react'


interface Props {
    href: string,
    text: string
}

const UtbusinessNavLink: FC<Props> = ({href, text}) => {
    const navigate = useNavigate()

  return (
    <button className={styles.nav} onClick={() => navigate(href)}>
        <h2>{text}</h2>
    </button>
  )
}

export default UtbusinessNavLink