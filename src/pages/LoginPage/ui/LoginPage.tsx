import { Container } from '@/shared'
import styles from './LoginPage.module.scss'
import { BackArrow } from '@/shared'
import { useNavigate } from 'react-router'
import {AnotherLogo} from '@/shared'
import { LoginForm } from '@/features'

const LoginPage = () => {
    
    const navigate = useNavigate()

  return (
    <Container>
            <main className={styles.login}>
                <section className={styles.login_content}>
                    <button className={styles['btn-back']} onClick={() => navigate(-1)}>
                        <BackArrow />
                    </button>
                    <div className={styles.logo}>
                        <AnotherLogo />
                    </div>
                    <LoginForm />
                    <button className={styles['btn-recover-pass']} onClick={() => navigate('/recover-password')}>Forgot password? Recover</button>
                </section>
            </main>
        </Container>
  )
}

export default LoginPage;