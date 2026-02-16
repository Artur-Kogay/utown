import { Container, LinksList } from '@/shared'
import styles from './UtownContactSupportPage.module.scss'

const UtownContactSupportPage = () => {

      const linksData = [
        {
            id: 1,
            text: 'Message on Telegram',
            href: 'privacy-policy'
        },
        {
            id: 2,
            text: 'Call Mobile Phone',
            href: 'terms-of-use'
        }
    ]

  return (
    <main className={styles['contact-support']}>
        <Container>
        <h1 className={styles.title}>Contact Support</h1>
        <LinksList className={styles.links} linksData={linksData}/>
        </Container>
    </main>
  )
}

export default UtownContactSupportPage