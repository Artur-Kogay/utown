import { Container } from '@/shared'
import styles from './VerificationCodePage.module.scss'
import { BackArrow } from '@/shared'
import { useNavigate } from 'react-router'
import { VerificationCode } from '@/features'

const VerificationCodePage = () => {
    
    const navigate = useNavigate()

  return (
    <Container>
            <main className={styles.verification}>
                <section className={styles.verification_content}>
                    <button className={styles['btn-back']} onClick={() => navigate('/sign-up')}>
                        <BackArrow />
                    </button>
                    <div className={styles.title}>
                        <h1>Verification code</h1>
                    </div>
                    <div className={styles.subtitle}>
                        <p>Enter the verification code sent via SMS</p>
                    </div>
                    <VerificationCode />
                </section>
            </main>
        </Container>
  )
}

export default VerificationCodePage