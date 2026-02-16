import { Alert, Button, Container, InputGroup, isFetchBaseQueryError, profile } from '@/shared'
import styles from './RecoverPasswordPage.module.scss'
import { BackArrow } from '@/shared'
import { useNavigate } from 'react-router'
import { FormControl, FormErrorMessage } from '@chakra-ui/react'
import { useForm } from 'react-hook-form'
import { RecoverPasswordSchema, type IRecoverPassword } from '../models'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRecoverPasswordMutation } from '../api'

const RecoverPasswordPage = () => {

    const [recoverPassword, { isLoading, isError }] = useRecoverPasswordMutation()

    const navigate = useNavigate()

    const {
        register,
        formState: { errors },
        setError,
        handleSubmit } = useForm<IRecoverPassword>({
            defaultValues: {
                username: ''
            },
            resolver: zodResolver(RecoverPasswordSchema),
            mode: 'all'
        })


    const onSubmit = async (user: IRecoverPassword) => {
        const result = await recoverPassword(user)

        if (result.data) {
            console.log(result.data);
        }

        if (result.error) {
            const error = result.error
            if (isFetchBaseQueryError(error)) {
                switch (error.status) {
                    case 401:
                        setError('root', { type: 'server', message: error.message })
                        break
                    case 500:
                        setError('root', { type: 'server', message: error.message })
                        break
                    default:
                        setError('root', { type: 'server', message: error.message })
                }

            }
        }
    }


    return (
        <Container>
            <main className={styles['recover-password']}>
                <section className={styles['recover-password_content']}>
                    <button className={styles['btn-back']} onClick={() => navigate('/')}>
                        <BackArrow />
                    </button>
                    <div className={styles.title}>
                        <h1>Recover password</h1>
                    </div>
                    <div className={styles.subtitle}>
                        <p>Enter the phone number you registered earlier</p>
                    </div>
                    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
                        <label>
                            <h2>Username</h2>
                            <FormControl isInvalid={!!errors.username}>
                                <InputGroup {...register('username')} type="text" img={profile} placeholder="Enter your username" />
                                <FormErrorMessage>{errors.username?.message}</FormErrorMessage>
                            </FormControl>
                        </label>

                        <Button disabled={isLoading} isTheme={true}>Reset password</Button>
                    </form>
                </section>
            </main>
            {
                isError && <Alert description={errors.root?.message || 'Please, try again'} status='error' />
            }
        </Container>
    )
}

export default RecoverPasswordPage;