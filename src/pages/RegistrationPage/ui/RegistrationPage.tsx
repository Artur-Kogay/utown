import { BackArrow, Container } from "@/shared"
import { useNavigate } from "react-router"
import {RegistrationForm} from '@/features'
import styles from './RegistrationPage.module.scss'

const RegistrationPage = () => {

    const navigate = useNavigate()

    return (
        <Container>
            <main className={styles['sign-up']}>
                <section className={styles['sign-up_content']}>
                    <button className={styles['btn-back']} onClick={() => navigate(-1)}>
                        <BackArrow />
                    </button>
                    <div className={styles.title}>
                        <h1>User Registration</h1>
                    </div>
                    <div className={styles.subtitle}>
                        <p>Register to access all the benefits of the app</p>
                    </div>
                        <RegistrationForm />
                    <div className={styles.tools}>
                        <button className={styles['btn-go-login']} onClick={() => navigate('/sign-in')}>Already have an account?</button>
                        <p>By registering, you agree to the Terms of Service and Privacy Policy, as well as the Cookie Policy.</p>
                    </div>
                </section>
            </main>
        </Container>
    )
}

export default RegistrationPage