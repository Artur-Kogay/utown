import type { FC } from "react"
import styles from './Logo.module.scss'
import clsx from "clsx"

interface Props {
    text?: string,
    color?: string,
    gap?: number,
    className?: string
}

const Logo: FC<Props> = ({ text, color = 'white', gap = 7.23, className }) => {

    return (
        <div className={clsx(styles.logo, className) } style={{gap: gap}}>
            <svg width="currentSize" height="43" viewBox="0 0 75 43" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M21.0983 42.1011C15.1852 42.1011 10.573 40.4652 7.26164 37.1933C3.98973 33.9214 2.35378 29.25 2.35378 23.1793V15.1647H11.933V22.8245C11.933 30.2356 15.0078 33.9411 21.1574 33.9411C24.1533 33.9411 26.4397 33.0541 28.0166 31.2802C29.5934 29.4669 30.3818 26.6483 30.3818 22.8245V0H39.8427V23.1793C39.8427 29.25 38.1871 33.9214 34.8757 37.1933C31.6038 40.4652 27.0113 42.1011 21.0983 42.1011Z" fill={color} />
                <path d="M51.6716 7.80527H38.4263V0H74.4961V7.80527H61.2508V41.3916H51.6716V7.80527Z" fill={color} />
                <path d="M16.2278 19.1978L0.0952148 0H11.872L28.4886 19.1978H16.2278Z" fill={color} />
            </svg>

            { text && <h2 className={clsx(styles.title)} style={{ color }}>{text}</h2>}
        </div>
    )
}

export default Logo