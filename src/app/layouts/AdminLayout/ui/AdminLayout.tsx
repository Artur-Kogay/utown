import { Outlet } from 'react-router'
import styles from './AdminLayout.module.scss'
import { DashboardHeader, DashboardPanel } from '@/widgets'

const AdminLayout = () => {
  return (
    <div className={styles.dashboard}>
        <DashboardPanel />
        <DashboardHeader />
        <Outlet />
    </div>
  )
}

export default AdminLayout