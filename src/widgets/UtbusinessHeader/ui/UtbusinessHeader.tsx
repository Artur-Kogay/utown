import { BackArrow, BurgerMenu, Container, Logo } from '@/shared'
import styles from './UtbusinessHeader.module.scss'
import type { FC } from 'react';
import { useNavigate } from 'react-router';

interface Props {
    themeColor: string,
    isBtnBack: boolean,
    logoText?: string,
    gapLogoWithText: number,
    titleClassName?: string,
    handleBurgerMenu: () => void,
    isActiveBurger: boolean
}

const UtbusinessHeader: FC<Props> = ({ ...props }) => {
    const { gapLogoWithText, themeColor, isBtnBack, logoText, titleClassName, handleBurgerMenu, isActiveBurger } = props;

    const navigate = useNavigate()

    return (
        <header className={styles['utbusiness-header']}>
            <Container>
                <div className={styles['utbusiness-header_content']}>
                    {isBtnBack
                        ?
                        <button className={styles['back-btn']} onClick={() => navigate(-1)}><BackArrow style={{ color: themeColor }} /></button>
                        :
                        <BurgerMenu isActive={isActiveBurger} handleBurgerMenu={handleBurgerMenu}/>
                    }
                    <div className={styles.logo}>
                        <Logo color={themeColor} text={logoText} gap={gapLogoWithText} className={titleClassName} />
                    </div>
                </div>
            </Container>
        </header>
    )
}

export default UtbusinessHeader