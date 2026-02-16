import Splash from '../Splash/Splash'
import Logo from '../Logo/Logo'
import styles from './SplashScreen.module.scss'
import { Spinner } from '@chakra-ui/react'
import type { FC } from 'react'

interface Props {
    theme: 'blue' | 'dark',
    title: string,
    logoColor: string,
    titleClassName?: string
}

const SplashScreen: FC<Props> = ({theme, title, logoColor, titleClassName}) => {
  return (
    <Splash theme={theme}>
        <div className={styles.content}>
            <Logo color={logoColor} text={title} className={titleClassName} />
            <Spinner size={'xl'} color='white' borderWidth="7px"/>
        </div>

    </Splash>
  )
}

export default SplashScreen