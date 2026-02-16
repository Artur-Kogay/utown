import { Switch } from '@chakra-ui/react'
import styles from './DishCard.module.scss'
import type { FC } from 'react'

interface Props {
    img: string,
    title: string,
    price: string,
    desc: string,
    isEditing: boolean
}
const Dish: FC<Props> = ({ img, title, price, desc, isEditing }) => {
    return (
        <div className={styles.dish}>
            <div className={styles.dish_content}>
                <h3 className={styles.dish_title}>{title}</h3>
                <p className={styles.dish_desc}>{desc}
                </p>
                <span className={styles.dish_price}>{price}</span>
            </div>
            <div className={styles.dish_image}>
                <img src={img} alt="test" />
                {
                    isEditing && <button>Edit</button>
                }
            </div>
            {
                isEditing &&
                <div className={styles.switcher}>
                    <Switch size={'lg'} sx={{
                        "&[data-checked] span.chakra-switch__track": {
                            bg: '#0CD037',
                        },
                    }} />
                    <span>Put on hold</span>
                </div>
            }

        </div>
    )
}

export default Dish