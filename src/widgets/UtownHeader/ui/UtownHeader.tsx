import { AnotherLogo, BackArrow, Container, Logo } from '@/shared'
import styles from './UtownHeader.module.scss'
import { Bell } from '@/shared'
import type { FC } from 'react'
import { useNavigate } from 'react-router'

interface Props {
  themeColor: string,
  isNotifications: boolean,
  isBtnBack: boolean,
  isAnotherLogoIcon?: boolean,
  logoText?: string,
  bellColor?: string,
  gapLogoWithText: number
}

const UtownHeader: FC<Props> = ({ ...props }) => {

  const {gapLogoWithText, themeColor, isBtnBack, isNotifications, isAnotherLogoIcon, logoText, bellColor} = props;

  const navigate = useNavigate()

  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.header_content}>
            {isBtnBack && <button className={styles['back-btn']} onClick={() => navigate(-1)}><BackArrow style={{color: themeColor}}/></button>}
          <div className={styles.logo}>
            {
              isAnotherLogoIcon
                ?
                <AnotherLogo />
                :
                <Logo color={themeColor} text={logoText} gap={gapLogoWithText}/>
            }
          </div>
          <div className={styles.header_notifications}>
            {
              isNotifications && <button onClick={() => navigate(-1)}><Bell pathStrokeColor={bellColor ? bellColor : 'white'} circleFillColor={'red'}/></button>
            }
          </div>
        </div>
      </Container>
    </header>
  )
}

export default UtownHeader