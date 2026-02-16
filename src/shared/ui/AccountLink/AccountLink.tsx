import { useNavigate } from 'react-router'
import styles from './AccountLink.module.scss'
import type { FC } from 'react'
import { ArrowRightLinkIcon } from '../../assets'

interface Props {
    text: string,
    href: string
}

const AccountLink: FC<Props> = ({text, href}) => {

    const navigate = useNavigate()

    return (
        <button className={styles.link} onClick={() => navigate(href)}>
            <span>{text}</span>
            <span><ArrowRightLinkIcon /></span>
        </button>
    )
}

export default AccountLink