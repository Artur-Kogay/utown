import { useSelector } from 'react-redux'
import styles from './UtownAccountSettings.module.scss'
import type { RootState } from '@/app'
import { userProfile } from '../assets'
import { LinksList } from '@/shared'

const UtownAccountSettings = () => {
    const fullName = useSelector((state: RootState) => state.user.fullName)

    const linksData = [
        {
            id: 1,
            text: 'Edit Personal Information',
            href: 'edit'
        },
        {
            id: 2,
            text: 'Password',
            href: 'update-password'
        },
    ]
    
    return (
        <main className={styles['account-settings']}>
                <div className={styles['account-settings_content']}>
                    <h1>Account Settings</h1>
                    <div className={styles['user-info']}>
                        <div><img src={userProfile} alt="profile" /></div>
                        <h2>{fullName}</h2>
                    </div>
                    <LinksList className={styles.links} linksData={linksData}/>
                    <button className={styles['delete-btn']}>Delete Account</button>
                </div>
        </main>
    )
}

export default UtownAccountSettings