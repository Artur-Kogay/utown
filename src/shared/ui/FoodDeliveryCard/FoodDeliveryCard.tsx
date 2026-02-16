import { Bike } from '@/shared/assets'
import styles from './FoodDeliveryCard.module.scss'
import type { FC } from 'react'

interface Props {
  img: string,
  title: string,
  subtitle: string,
  time: string,
  price: string
}

const FoodDeliveryCard: FC<Props> = ({img, title, subtitle, time, price}) => {
  return (
    <div className={styles['food-delivery-card']}>
        <div className={styles['food-delivery-card_image']}>
            <img src={img} alt="image" />
        </div>
        <div className={styles['food-delivery-card_info']}>
            <h2>{title}</h2>
            <h5>{subtitle}</h5>
        </div>
        <div className={styles['food-delivery-card_subinfo']}>
            <img src={Bike} alt="icon bike" />
            <h5>{price} •</h5>
            <h5>{time}</h5>
        </div>
    </div>
  )
}

export default FoodDeliveryCard