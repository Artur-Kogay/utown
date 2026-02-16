import FoodDeliveryCard from '@/shared/ui/FoodDeliveryCard/FoodDeliveryCard';
import styles from './FoodDeliverySlider.module.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import { AdOne } from '@/shared';
import {Autoplay} from 'swiper/modules'


const FoodDeliverySlider = () => {
  const foods = [
    {
      title: 'test1',
      time: 'time',
      img: AdOne,
      subtitle: 'subtitle',
      price: 'price'
    },
    {
      title: 'test2',
      time: 'time',
      img: AdOne,
      subtitle: 'subtitle',
      price: 'price'
    },
    {
      title: 'test3',
      time: 'time',
      img: AdOne,
      subtitle: 'subtitle',
      price: 'price'
    },
    {
      title: 'test4',
      time: 'time',
      img: AdOne,
      subtitle: 'subtitle',
      price: 'price'
    },
    {
      title: 'test5',
      time: 'time',
      img: AdOne,
      subtitle: 'subtitle',
      price: 'price'
    },
  ]
  return (
    <section className={styles['food-delivery']}>
      <div className={styles['food-delivery_header']}>
        <h2>Food delivery</h2>
        <button>More</button>
      </div>
      <Swiper
        className={styles['food-delivery-slider']}
        slidesPerView={2.2}
        spaceBetween={12}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false
        }}
        modules={[Autoplay]}
        loop={true}
      >
        {
          foods.map(({ title, time, img, subtitle, price }) => (
            <SwiperSlide className={styles['food-delivery-slider_slide']}>
              <FoodDeliveryCard key={title} price={price} subtitle={subtitle} img={img} time={time} title={title} />
            </SwiperSlide>
          ))
        }
      </Swiper>
    </section>
  )
}

export default FoodDeliverySlider