import { AddNewEstablishmentForm } from '@/features'
import styles from './AdminAddEstablishmentsPage.module.scss'
import { Toolbar } from '@/widgets'

const AdminAddEstablishmentsPage = () => {
  return (
    <div className={styles.dashboard}>
        <Toolbar title='Add new establishment' isTools={false}/>
        <AddNewEstablishmentForm />
    </div>
  )
}

export default AdminAddEstablishmentsPage