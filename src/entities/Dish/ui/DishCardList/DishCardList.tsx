import { DishCard } from '../..'
import styles from './DishCardList.module.scss'

const DishCardList = ({ data }) => {
    return (
        <div className={styles.dish__card_list}>
            {
                data.map(({ title, price, id, desc, img }) => (
                    <DishCard key={id} title={title} price={price} desc={desc} img={img} isEditing={true} />
                ))
            }
        </div>
    )
}

export default DishCardList