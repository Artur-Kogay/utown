import { Container } from '@/shared'
import styles from './UtownUpdatePasswordPage.module.scss'
import { UpdatePasswordForm } from "@/features"

const UtownUpdatePasswordPage = () => {
  return (
    <main className={styles['update-password-page']}>
        <Container>
        <h1 className={styles.title}>Password</h1>
        <UpdatePasswordForm />
        </Container>
    </main>
  )
}

export default UtownUpdatePasswordPage