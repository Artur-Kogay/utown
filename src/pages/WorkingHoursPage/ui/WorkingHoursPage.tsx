import { Link } from 'react-router'
import { daysLinks } from '../lib'
import styles from './WorkingHoursPage.module.scss'
import { Container } from '@/shared'

const WorkingHoursPage = () => {
    return (
        <main className={styles['working-hours']}>
            <Container>
                <h1 className={styles.title}>Opening hours of the establishment</h1>
                <section className={styles['day-list']}>
                    {
                        daysLinks.map(({ title }) => (
                            <Link key={title} className={styles['day-list_element']} to={`${title}/edit`}>
                                <span>{title}</span>
                                <span>Edit</span>
                            </Link>
                        ))
                    }
                </section>
            </Container>
        </main>
    )
}

export default WorkingHoursPage