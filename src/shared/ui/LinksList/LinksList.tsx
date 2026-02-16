import AccountLink from "../AccountLink/AccountLink"
import type { FC } from 'react'

interface Props {
    linksData: {id: number, text: string, href: string}[],
    className: string
}

const LinksList: FC<Props> = ({linksData, className}) => {
  return (
    <section className={className}>
        {
            linksData.map(({id, text, href}) => <AccountLink key={id} text={text} href={href}/>)
        }
    </section>
  )
}

export default LinksList