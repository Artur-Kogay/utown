import { AdOne, AdTwo } from '@/shared/assets'
import styles from './AdvertisingList.module.scss'
import AdvertisingCard from '../AdvertisingCard/AdvertisingCard'

const AdvertisingList = () => {
    const advertisings = [
        {
            id: 1,
            img: AdOne
        },
        {
            id: 2,
            img: AdTwo
        },
                {
            id: 3,
            img: AdOne
        },
                {
            id: 4,
            img: AdTwo
        },
                {
            id: 5,
            img: AdOne
        },
    ]
  return (
    <section className={styles.marquee}>
        <div className={styles.marquee_container}>
        {
            advertisings.map(({img, id}) => (
                <AdvertisingCard img={img} key={`a - ${id}`}/>
            ))
        }
                {
            advertisings.map(({img, id}) => (
                <AdvertisingCard img={img} key={`a - ${id}`}/>
            ))
        }
        </div>
    </section>
  )
}

export default AdvertisingList