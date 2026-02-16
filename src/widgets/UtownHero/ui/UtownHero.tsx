import { useSelector } from 'react-redux'
import styles from './UtownHero.module.scss'
import type { RootState } from '@/app'
import { WeatherCard } from '@/features'
import { shoppingCart } from '@/shared'

const UtownHero = () => {
  const fullName = useSelector((state: RootState) => state.user.fullName)

  return (
    <section className={styles.hero}>
      <h2 className={styles.hero_user}>Hello, {fullName || 'User'}!</h2>
      <div className={styles.hero_content}>
        <WeatherCard />
          <button className={styles['shopping_btn']}>
            <img src={shoppingCart} alt="shopping cart icon" />
            <h2>
              Your active orders
            </h2>
          </button>
      </div>
    </section>
  )
}

export default UtownHero