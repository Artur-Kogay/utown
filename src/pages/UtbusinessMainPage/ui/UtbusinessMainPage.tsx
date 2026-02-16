import { Button, Container, UtbusinessNavLink } from '@/shared'
import styles from './UtbusinessMainPage.module.scss'
import { Switch } from '@chakra-ui/react'
import { navData } from '../lib'
import { WorkingHoursSlider } from '@/widgets'
import { useNavigate } from 'react-router'

const UtbusinessMainPage = () => {
  const navigate = useNavigate()
  return (
    <main className={styles['main-page']}>
      <Container>
        <div className={styles['main-page_content']}>
          <h1 className={styles.title}>
            Fast Chicken
          </h1>
          <div className={styles.suspend}>
            <div>
            <h2>Suspend operations</h2>
            <p>Temporarily suspend the establishment's operations</p>
            </div>
            <Switch className={styles.suspend_switch} size={'lg'}/>
          </div>
          <section className={styles.navigation}>
            <h2 className={styles.navigation_title}>Navigation</h2>
            <div className={styles.navigation_links}>
            {
              navData.map(({id, text, href}) => {
                return <UtbusinessNavLink key={id} text={text} href={href} />
              })
            }
            </div>
          </section>
          <section className={styles['working-hours']}>
            <h2 className={styles['working-hours_title']}>Working hours</h2>
            <WorkingHoursSlider />
            <Button isTheme={true} fc={() => navigate('/utbusiness/working-hours')}>Specify the establishment's working hours</Button>
          </section>
        </div>
      </Container>
    </main>
  )
}

export default UtbusinessMainPage