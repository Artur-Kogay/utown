import styles from './UtbusinessMenuPage.module.scss'
import { Button, Container } from '@/shared'
import Img from './Image.png'
import { DishCard, DishCardList } from '@/entities'
import { useNavigate } from 'react-router'

const UtbusinessMenuPage = () => {
    const navigate = useNavigate()
    const testArr = [
        {
            id: 1,
            title: 'pizza',
            price: '32312',
            desc: 'desc',
            img: Img
        },
                {
            id: 3,
            title: 'pizza',
            price: '32312',
            desc: 'desc',
            img: Img
        },
                {
            id: 2,
            title: 'pizza',
            price: '32312',
            desc: 'desc',
            img: Img
        },
    ]
    return (
        <main className={styles.hero}>
            <Container>
                <h1 className={styles.title}>Menu</h1>
                <section className={styles.categories}>
                    <button><span>Pizza</span></button>
                    <button><span>Salads</span></button>
                    <button><span>Drinks</span></button>
                    <button><span>Drinks</span></button>
                    <button><span>Drinks</span></button>
                    <button><span>Drinks</span></button>
                </section>
            </Container>
            <section className={styles.dishes}>
                <Container>
                    <h2 className={styles.dishes_title}>Pizza</h2>
                </Container>
                    {
                        <DishCardList data={testArr}/>
                    }
            </section>
            <footer className={styles.footer}>
                <Button fc={() => navigate('edit')} isTheme={true}>Edit menu</Button>
            </footer>
        </main>
    )
}

export default UtbusinessMenuPage