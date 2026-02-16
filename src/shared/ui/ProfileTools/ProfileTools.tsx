import { Link } from 'react-router'
import styles from './ProfileTools.module.scss'
import type { FC, SVGProps } from 'react'

interface Props {
    linksData: {text: string, Img:  FC<SVGProps<SVGSVGElement>>, to: string}[]
}

const ProfileTools: FC<Props> = ({linksData}) => {    

  return (
    <nav className={styles['profile-tools']}>
       {
        linksData.map(({text, Img, to}) => (
            <Link to={to} key={text}>
            <Img />
            <span>{text}</span>
            </Link>
        ))
       }
    </nav>
  )
}

export default ProfileTools