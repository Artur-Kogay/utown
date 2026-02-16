import styles from './Input.module.scss'
import {Input as ChakraInput} from '@chakra-ui/react'

const Input = ({...props}) => {
  return (
        <ChakraInput
          className={styles.input}
          {...props}
          size={'lg'}
        />
  )
}

export default Input