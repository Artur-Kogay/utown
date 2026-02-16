import styles from './UtownMainPage.module.scss'
import { AdvertisingList, CategoriesList, Container } from '@/shared'
import { UtownHero } from '@/widgets';
import FoodDeliverySlider from '@/widgets/FoodDeliverySlider/ui/FoodDeliverySlider';
import { FoodDelivery, Jobs, Mobile, Services } from '@/shared/assets'


const UtownMainPage = () => {

  const categories = [
    {
      img: FoodDelivery,
      text: 'Food delivery',
      bgColor: '#8475E8',
      url: '/utown-food'
    },
    {
      img: Mobile,
      text: 'Mobile connection',
      bgColor: '#36D6A4',
      url: '/utown-food'

    },
    {
      img: Services,
      text: 'Services',
      bgColor: '#1FBCDF',
      url: '/utown-food'
    },
    {
      img: Jobs,
      text: 'Jobs',
      bgColor: '#F6A64F',
      url: '/utown-food'
    },
  ]

  return (

    <main className={styles.main}>
      <div className={styles.main_content}>
        <Container>
          <UtownHero />
          <CategoriesList cardsData={categories} className={styles['categories-list']} />
        </Container>
        <AdvertisingList />
        <FoodDeliverySlider />
      </div>
    </main>
  )
}

export default UtownMainPage