import FoodDeliverySlider from '@/widgets/FoodDeliverySlider/ui/FoodDeliverySlider';
import styles from './UtownFavouritesPage.module.scss';
import { Container } from '@/shared';

const UtownFavouritesPage = () => {
    return (
        <main className={styles.favourites}>
            <Container>
                <section className={styles.favourites_content}>
                    <h1 className={styles.title}>Your Favourites</h1>
                    <FoodDeliverySlider />
                </section>
            </Container>
        </main>
    )
}

export default UtownFavouritesPage