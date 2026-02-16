import styles from './RegistrationForm.module.scss'
import { Alert, Button, InputGroup, isFetchBaseQueryError, ROLE_REDIRECT, USER_ROLES, lock, profile  } from '@/shared'
import { FormControl, FormErrorMessage, Select } from '@chakra-ui/react'
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod'
import { setUser } from '@/entities';
import { useRegistrationMutation } from '../../api'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router';
import Cookies from 'js-cookie'
import { RegistrationFormSchema, type IRegistrationForm } from '../../models';


const RegistrationForm = () => {
    const [registration, { isLoading, isError }] = useRegistrationMutation();
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
    } = useForm<IRegistrationForm>({
        defaultValues: {
            username: '',
            password: '',
            repeatPassword: '',
            firstName: '',
            lastName: '',
            role: USER_ROLES[0].value,
        },
        resolver: zodResolver(RegistrationFormSchema),
        mode: 'all'
    })

    const onSubmit = async (user: IRegistrationForm) => {
        const { repeatPassword: _, ...rest } = user;
        const result = await registration(rest)

        if (result.data) {
            dispatch(setUser(result.data.user));
            localStorage.setItem('accessToken', result.data.token)
            localStorage.setItem('user', JSON.stringify(result.data.user))
            Cookies.set('refreshToken', result.data.refreshToken)
            navigate(ROLE_REDIRECT[result.data.user.roles[0]])
        }

        if (result.error) {
            const error = result.error
            if (isFetchBaseQueryError(error)) {
                switch (error.status) {
                    case 400:
                        setError('root', { type: 'server', message: 'A user with this username already exists' })
                        break
                    case 500:
                        setError('root', { type: 'server', message: 'An unexpected client-side error occurred, please try again later.' })
                        break
                    default:
                        setError('root', { type: 'server', message: 'An unexpected error occurred, please try again later.' })

                }

            }
        }
    }

    return (
        <form onSubmit={handleSubmit(onSubmit)} className={styles['sign-up-form']}>
            {
                isError && <Alert description={errors.root?.message || 'Please, try again'} status='error' />
            }
            <label>
                <h2>Username</h2>
                <FormControl isInvalid={!!errors.username}>
                    <InputGroup {...register('username')} type="text" img={profile} placeholder="Enter your username" />
                    <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>First name</h2>
                <FormControl isInvalid={!!errors.firstName}>
                    <InputGroup {...register('firstName')} type="text" img={profile} placeholder="Enter your first name" />
                    <FormErrorMessage>{errors.firstName?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>Last name</h2>
                <FormControl isInvalid={!!errors.lastName}>
                    <InputGroup {...register('lastName')} type="text" img={profile} placeholder="Enter your last name" />
                    <FormErrorMessage>{errors.lastName?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>Password</h2>
                <FormControl isInvalid={!!errors.password}>
                    <InputGroup {...register('password')} type="password" img={lock} placeholder="Enter your password" />
                    <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <FormControl isInvalid={!!errors.repeatPassword}>
                    <InputGroup {...register('repeatPassword')} type="password" img={lock} placeholder="Repeat your password" />
                    <FormErrorMessage>{errors.repeatPassword?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>Role</h2>
                <Select {...register('role')}>
                    {
                        USER_ROLES.map(({ value, role, id }) => (
                            <option key={id} value={value}>{role}</option>
                        ))
                    }
                </Select>
            </label>
            <Button disabled={isLoading} isTheme={true}>Get code</Button>
        </form>
    )
}

export default RegistrationForm