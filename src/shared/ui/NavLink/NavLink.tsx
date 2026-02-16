import { Link } from 'react-router'
import styles from './NavLink.module.scss'
import type { FC, ReactNode } from 'react'
import clsx from 'clsx'
import { useActiveLink } from '@/shared/lib'


interface Props {
    href: string,
    Icon: ReactNode,
    text: string,
}

const NavLink: FC<Props> = ({href, Icon, text}) => {
  const isActive = useActiveLink(href)

  return (
    <Link 
    className={
        clsx(styles.link, 
        isActive && styles.active)
    } 
    to={href}>
        {Icon}
        <span>{text}</span>
    </Link>
  )
}

export default NavLink