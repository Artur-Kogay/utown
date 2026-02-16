import { Button, Container, Logo, Splash } from '@/shared'
import styles from './UnautorizedPage.module.scss'
import { useNavigate } from 'react-router'

const UnautorizedPage = () => {
  const navigate = useNavigate()

  return (
    <Splash theme='blue'>
      <main className={styles['auth-choice']}>
        <div className={styles['auth-choice_content']}>
          <Container>
            <div className={styles['auth-choice_logo']}>
              <Logo text='own' />
            </div>
            <div className={styles['auth-choice_btns']}>
              <Button fc={() => navigate('/sign-in')} isTheme={false}>Log in</Button>
              <Button fc={() => navigate('/sign-up')} isTheme={false}>Register</Button>
            </div>
          </Container>
        </div>
      </main>
    </Splash>
  )
}

export default UnautorizedPage
