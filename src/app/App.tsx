import './App.module.scss'
import { setUser, type IUser } from '@/entities';
import { Outlet, useLocation, useNavigate } from 'react-router'
import { useEffect } from 'react'
import { useDispatch } from 'react-redux';
import { ROLE_REDIRECT, SplashScreen, useLoading } from '@/shared';

function App() {
  const { isLoading, startLoading, stopLoading } = useLoading()
  const dispatch = useDispatch()
  const location = useLocation()
  const navigate = useNavigate()

useEffect(() => {
    startLoading(); 

    const savedUser = localStorage.getItem('user');

    if (savedUser) {
      const user: IUser = JSON.parse(savedUser);
      dispatch(setUser(user));
      if(location.pathname === '/') {
        navigate(ROLE_REDIRECT[user.roles[0]])
      }
    } else {      
      navigate('/unautorized', { replace: true })
    }

    stopLoading(); 
  }, []);

  if (isLoading) return <SplashScreen theme='blue' title='own' logoColor='white' />

  return (
    <Outlet />
  )

}

export default App
