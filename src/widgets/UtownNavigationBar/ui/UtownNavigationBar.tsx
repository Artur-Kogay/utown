import styles from './UtownNavigationBar.module.scss'
import { NavLink, Profile, Star, Home } from '@/shared'



const UtownNavigationBar = () => {
  const links = [
    {
      href: '/utown/main',
      text: 'Home',
      Icon: Home
    },
        {
      href: '/utown/favourites',
      text: 'Favourites',
      Icon: Star
    },
        {
      href: '/utown/profile',
      text: 'Profile',
      Icon: Profile
    },
  ]


  return (
    <nav className={styles.navigation}>
        {
          links.map(({href, text, Icon}) => (
            <NavLink 
            key={href} 
            text={text} 
            href={href}
            Icon={<Icon />}
            />
          ))
        }
    </nav>
  )
}

export default UtownNavigationBar