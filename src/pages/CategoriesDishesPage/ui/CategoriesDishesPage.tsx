import { Container, LinksList } from '@/shared'
import styles from './CategoriesDishesPage.module.scss'
import { linksData } from '../lib'

const CategoriesDishesPage = () => {
    return (
        <main className={styles.main}>
            <Container>
                <h1 className={styles.title}>Categories of dishes</h1>
                <LinksList linksData={linksData} className={styles.links} />
            </Container>
        </main>
    )
}

export default CategoriesDishesPage