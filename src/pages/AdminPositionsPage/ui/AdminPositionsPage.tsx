import { Table, Toolbar } from '@/widgets'
import styles from './AdminPositionsPage.module.scss'

const AdminPositionsPage = () => {
    const columnsData = [
        {
            key: 'name',
            label: 'Name'
        },
                {
            key: 'phoneNumber',
            label: 'Phone number'
        },
                {
            key: 'City',
            label: 'City'
        },
                {
            key: 'Orders',
            label: 'Number of orders'
        },
        {
            key: 'Categories',
            label: 'Categories'
        },
        {
            key: 'positions',
            label: 'Positions'
        },
        {
            key: 'OrderHistory',
            label: 'Order history'
        },
    ]
    
  return (
        <div className={styles.dashboard}>
        <Toolbar title='Positions'/>
        <Table columns={columnsData} data={[]} />
    </div>
  )
}

export default AdminPositionsPage