import styles from './AdvertisingCard.module.scss'

const AdvertisingCard = ({img}: {img: string}) => {
  return (
    <div className={styles['advertising-card']}>
        <img src={img} alt="image" />
    </div>
  )
}

export default AdvertisingCard