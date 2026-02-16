import { Container } from '@/shared'
import styles from './UtownEditUserInfoPage.module.scss'
import { EditUserInfoForm } from "@/features"

const UtownEditUserInfoPage = () => {
  return (
    <main className={styles['edit-page']}>
        <Container>
        <h1 className={styles.title}>Personal Information</h1>
        <EditUserInfoForm />
        </Container>
    </main>
  )
}

export default UtownEditUserInfoPage