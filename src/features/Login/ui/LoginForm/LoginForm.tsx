import styles from './LoginForm.module.scss'
import { Alert, Button, InputGroup, isFetchBaseQueryError, ROLE_REDIRECT } from '@/shared'
import { lock, profile } from '@/shared'
import { FormControl, FormErrorMessage } from '@chakra-ui/react'
import { useForm } from 'react-hook-form';
import { LoginFormSchema, type ILogin } from '../../models'
import { zodResolver } from '@hookform/resolvers/zod'
import { setUser } from '@/entities';
import { useLoginMutation } from '../../api';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import Cookies from 'js-cookie';

const SignInForm = () => {
    const [signIn, { isLoading, isError }] = useLoginMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<ILogin>({
        defaultValues: {
            username: '',
            password: '',
        },
        resolver: zodResolver(LoginFormSchema),
        mode: 'all'
    })

    const onSubmit = async (user: ILogin) => {
        const result = await signIn(user)

        if (result.data) {
            dispatch(setUser(result.data.user));
            localStorage.setItem('accessToken', result.data.token)
            localStorage.setItem('user', JSON.stringify(result.data.user))
            Cookies.set('refreshToken', result.data.refreshToken)
            navigate(ROLE_REDIRECT[result.data.user.roles[0]])
        }

        if (result.error) {
            const error = result.error
            if (isFetchBaseQueryError(error) ) {
                switch (error.status) {
                    case 401:
                        setError('root', {type: 'server', message: error.message})
                        break
                    case 500:
                        setError('root', {type: 'server', message: error.message})
                        break
                    default:
                        setError('root', {type: 'server', message: error.message})

                }

            }
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles['login-form']}>
            {
                isError && <Alert description={errors.root?.message || 'Please, try again'} status='error'/>
            }
            <label>
                <h2>Username</h2>
                <FormControl isInvalid={!!errors.username}>
                    <InputGroup {...register('username')} type="text" img={profile} placeholder="Enter your username" />
                    <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>Password</h2>
                <FormControl isInvalid={!!errors.password}>
                    <InputGroup {...register('password')} type="password" img={lock} placeholder="Enter your password" />
                    <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <Button disabled={isLoading} isTheme={true}>Log in</Button>   
        </form>
    )
}

export default SignInForm