import { Container, LinksList } from '@/shared'
import styles from './UtownInformationPage.module.scss'

const UtownInformationPage = () => {

      const linksData = [
        {
            id: 1,
            text: 'Privacy Policy',
            href: 'privacy-policy'
        },
        {
            id: 2,
            text: 'Terms of Use',
            href: 'terms-of-use'
        },
        {
            id: 3,
            text: 'Disclaimer',
            href: 'disclaimer'
        },
    ]

  return (
    <main className={styles['information-page']}>
        <Container>
        <h1 className={styles.title}>Information</h1>
        <LinksList className={styles.links} linksData={linksData}/>
        </Container>
    </main>
  )
}

export default UtownInformationPage