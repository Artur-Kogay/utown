import { Container, LinksList } from '@/shared'
import styles from './EditMenuPage.module.scss'
import { linksData } from '../lib'

const EditMenuPage = () => {
    return (
        <main className={styles.main}>
            <Container>
                <h1 className={styles.title}>Edit Menu</h1>
                <LinksList linksData={linksData} className={styles.links} />
            </Container>
        </main>
    )
}

export default EditMenuPage