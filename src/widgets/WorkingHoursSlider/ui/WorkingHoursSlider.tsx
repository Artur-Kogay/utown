import styles from './WorkingHoursSlider.module.scss'
import { Swiper, SwiperSlide } from 'swiper/react';
import {Autoplay} from 'swiper/modules'


const WorkingHoursSlider = () => {
  const hours = [
    {
      title: 'Mon',
      time: '09:00 - 22:00'
    },
    {
      title: 'Tue',
      time: '09:00 - 22:00'
    },
    {
      title: 'Wed',
      time: '09:00 - 22:00'
    },
    {
      title: 'Thu',
      time: '09:00 - 22:00'
    },
    {
      title: 'Fri',
      time: '09:00 - 22:00'
    },
        {
      title: 'Sat',
      time: '09:00 - 22:00'
    },
        {
      title: 'Sun',
      time: '09:00 - 22:00'
    },
  ]

  return (
      <Swiper
        className={styles['working-hours-slider']}
        slidesPerView={3.7}
        spaceBetween={9}
        autoplay={{
          delay: 2000,
          disableOnInteraction: false
        }}
        modules={[Autoplay]}
        loop={true}
      >
        {
          hours.map(({ title, time }) => (
            <SwiperSlide key={title} className={styles['working-hours-slider_slide']}>
                <h2>{title}</h2>
                <div>
                  <span>{time}</span>
                </div>
            </SwiperSlide>
          ))
        }
      </Swiper>
  )
}

export default WorkingHoursSlider;