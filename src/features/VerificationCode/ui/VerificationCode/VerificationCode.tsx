import { PinInput, PinInputField, useDisclosure } from '@chakra-ui/react'
import styles from './VerificationCode.module.scss'
import { Button } from '@/shared'
import { useTimer } from '../../lib'
import { useEffect } from 'react'
import { SuccessfullModal } from '@/shared'

const VerificationCode = () => {
    const { isTimerRunning, seconds, minutes, startTimer, resetTimer } = useTimer();
    const { onOpen, onClose, isOpen } = useDisclosure()

    useEffect(() => {
        startTimer()
    }, [])

    return (
        <section className={styles['verification-form']}>
            <section className={styles['pin-inputs']}>
                <PinInput placeholder={''}>
                    <PinInputField />
                    <PinInputField />
                    <PinInputField />
                    <PinInputField />
                </PinInput>
            </section>
            <div className={styles.timer}>
                {
                    isTimerRunning ? 
                    <div className={styles.timer_timezone}>
                        <span>{minutes < 10 ? '0' + minutes : minutes}</span>
                        <span>:</span>
                        <span>{seconds < 10 ? '0' + seconds : seconds}</span>
                    </div> 
                    : 
                    <button onClick={startTimer} className={styles.timer_btn}>
                        Didn’t receive the code? Try again
                    </button>
                }
            </div>
            <Button fc={onOpen} isTheme={true}>Confirm</Button>
            <SuccessfullModal isOpen={isOpen} onClose={onClose} title='Registration was successful' description='You can now fully enjoy all the features' />
        </section>
    )
}

export default VerificationCode