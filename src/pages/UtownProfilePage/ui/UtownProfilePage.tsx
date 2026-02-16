import styles from './UtownProfilePage.module.scss'
import { CategoriesList, Container, ProfileTools } from '@/shared'
import { useSelector } from 'react-redux'
import type { RootState } from '@/app'
import {categories, linksData} from '../lib'
import { LogoutBtn } from '@/features'

const UtownProfilePage = () => {

  const fullName = useSelector((state: RootState) => state.user.fullName)

  return (
    <div className={styles['profile']}>
      <Container>
        <main>
          <h2 className={styles.fullName}>Hello, {fullName}!</h2>
          <CategoriesList cardsData={categories} className={styles['categories-list']} />
          <ProfileTools linksData={linksData}/>
          <LogoutBtn />
        </main>
      </Container>
    </div>
  )
}

export default UtownProfilePage