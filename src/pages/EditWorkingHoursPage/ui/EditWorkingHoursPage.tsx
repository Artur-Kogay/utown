import { useParams } from 'react-router'
import styles from './EditWorkingHoursPage.module.scss'
import { Container } from '@/shared'
import {EditWorkingHoursForm} from '@/features'

const EditWorkingHoursPage = () => {
    const { title } = useParams()

    return (
        <Container>
            <main className={styles['edit-hours']}>
                <div className={styles['edit-hours_content']}>
                    <h1 className={styles['edit-hours_title']}>{title}</h1>
                    <EditWorkingHoursForm day={title ? title.toLocaleLowerCase() : 'day'}/>
                </div>
            </main>
        </Container>
    )
}

export default EditWorkingHoursPage