import styles from './DashboardHeader.module.scss'
import {dashboardIconUser} from '../assets'

const DashboardHeader = () => {
  return (
    <header className={styles.dashboard__header}>
        <div className={styles.user__card}>
            <div className={styles.icon}>
                <img src={dashboardIconUser} alt="icon" />
            </div>
            <span>Admin</span>
        </div>
    </header>
  )
}

export default DashboardHeader