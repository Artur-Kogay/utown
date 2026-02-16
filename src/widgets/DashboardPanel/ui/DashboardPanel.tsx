import { DropDown, Logo } from '@/shared'
import styles from './DashboardPanel.module.scss'
import { SettingsIcon, UserIcon } from '../assets'
import { Menu, MenuButton, MenuItem, MenuList } from '@chakra-ui/react'
import { addLinksData, appLinks, userLinks } from '../lib'
import { Link } from 'react-router'

const DashboardPanel = () => {
  return (
    <aside className={styles.panel}>
        <header className={styles.panel_header}>
            <Logo text='own' gap={5.3} color='black'className={styles.title}/>
        </header>
        <div className={styles.panel_content}>
            <div className={styles.panel_element}>
                <DropDown title='Users' data={userLinks}/>
            </div>
            <div className={styles.panel_element}>
                <DropDown title='App' data={appLinks}/>
            </div>
            <Menu placement='right'>
                <MenuButton className={styles.add__btn}>
                <div>
                    <UserIcon />
                </div>
                <span>Add</span>
                </MenuButton>
                <MenuList >
                {
                    addLinksData.map(({text, href}) => (
                        <MenuItem className={styles.add__btn_link}>
                            <Link to={href}>{text}</Link>
                        </MenuItem>
                    ))
                }
                </MenuList>
            </Menu>            
        </div>
        <button className={styles.settings__btn}><SettingsIcon /></button>
    </aside>
  )
}

export default DashboardPanel