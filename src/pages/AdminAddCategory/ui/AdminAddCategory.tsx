import styles from './AdminAddCategory.module.scss'
import { Toolbar } from '@/widgets'

const AdminAddCategory = () => {
  return (
    <div className={styles.dashboard}>
        <Toolbar title='Add category' isTools={false}/>
    </div>
  )
}

export default AdminAddCategory