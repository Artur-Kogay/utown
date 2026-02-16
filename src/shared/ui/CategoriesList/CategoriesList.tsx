import CategroiesCard from '../CategroiesCard/CategroiesCard'
import type { FC } from 'react'
import type { ICategoryCard } from '../../lib'

interface Props {
    cardsData: ICategoryCard[]
    className: string,
}

const CategoriesList: FC<Props> = ({cardsData, className}) => {

  return (
    <section className={className}>
        {
            cardsData.map(({img, text, bgColor, url}) => (
                <CategroiesCard key={text} url={url} img={img} text={text} bgcolor={bgColor}/>
            ))
        }
    </section>
  )
}

export default CategoriesList