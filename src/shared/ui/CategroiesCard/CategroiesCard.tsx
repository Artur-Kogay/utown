import { Link } from 'react-router'
import styles from './CategroiesCard.module.scss'
import type { FC } from 'react'


interface Props {
  url: string,
  text: string,
  img: string,
  bgcolor: string
}

const CategroiesCard: FC<Props> = ({url, text, img, bgcolor}) => {
  return (
    <Link className={styles['categories-card']} style={{background: bgcolor}} to={url}>
        <img src={img} alt="icon" />
        <span>{text}</span>
    </Link>
  )
}

export default CategroiesCard