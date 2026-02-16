import { type FC } from 'react'
import styles from './TimeInput.module.scss'
import  'react-time-picker/dist/TimePicker.css' ; 

interface Props {
    text: string,
    disabled: boolean
}

const TimeInput: FC<Props> = ({text, disabled, ...props}) => {

  return (
    <label className={disabled ? styles['input-disabled'] : ''}>
        <span className={styles.title}>{text}</span>
        <input className={styles.timepicker} type="time" {...props} disabled={disabled} />
    </label>
  )
}

export default TimeInput