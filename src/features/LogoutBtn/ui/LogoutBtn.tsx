import { useNavigate } from 'react-router'
import styles from './LogoutBtn.module.scss'
import { Alert, LogoutIcon } from '@/shared'
import { useDispatch } from 'react-redux'
import { useLogoutMutation } from '../api'
import { removeUser } from '@/entities'
import Cookies from 'js-cookie'
import { Spinner } from '@chakra-ui/react'

const LogoutBtn = () => {
  const [fetchLogout, { isError, isLoading}] = useLogoutMutation()
  const dispatch = useDispatch()
  const navigate = useNavigate()


  const handleLogout = async () => {
    const result = await fetchLogout()

    if (result.data) {
      dispatch(removeUser())
      Cookies.remove('refreshToken')
      localStorage.clear()
      navigate('/unautorized')
    }
  }


  return (
    <>
      {
        isLoading && <div className={styles['spin-bg']}>
          <Spinner className={styles.spin} size={'xl'} color='white' borderWidth="7px"/>
        </div>
      }
      {
        isError && <Alert description={'Error! Please, try again later'} status='error' />
      }
      <button className={styles['logout-btn']} onClick={handleLogout}>
        <LogoutIcon />
        Logout
      </button>
    </>
  )
}

export default LogoutBtn