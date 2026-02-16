import styles from './UpdatePasswordForm.module.scss'
import { Alert, Button, Input, isFetchBaseQueryError } from '@/shared'
import { FormControl, FormErrorMessage } from '@chakra-ui/react'
import { useForm } from 'react-hook-form';
import { UpdatePasswordFormSchema, type IUpdate } from '../../models'
import { zodResolver } from '@hookform/resolvers/zod'
import { useUpdatePasswordMutation } from '../../api';


const UpdatePasswordForm = () => {
    const [fetchUpdatePassword, { isLoading, isError, isSuccess }] = useUpdatePasswordMutation();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
        reset
    } = useForm<IUpdate>({
        defaultValues: {
            oldPassword: '',
            newPassword: '',
            confirmPassword: ''
        },
        resolver: zodResolver(UpdatePasswordFormSchema),
        mode: 'all'
    })

    const onSubmit = async (passwordData: IUpdate) => {
        
        const result = await fetchUpdatePassword(passwordData)

        if(result.data) {
            reset()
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
        <form onSubmit={handleSubmit(onSubmit)} className={styles['update-password-form']}>
            {
                isSuccess && <Alert description={'Your password has been successfully changed'} status='success' />
            }
            {
                isError && <Alert description={errors.root?.message || 'Please, try again'} status='error' />
            }
            <label>
                <h2>Your Current Password</h2>
                <FormControl isInvalid={!!errors.oldPassword}>
                    <Input {...register('oldPassword')} type="text" placeholder="Enter your current password" />
                    <FormErrorMessage>{errors.oldPassword?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>Your New Password</h2>
                <FormControl isInvalid={!!errors.newPassword}>
                    <Input {...register('newPassword')} type="text" placeholder="Enter your new password" />
                    <FormErrorMessage>{errors.newPassword?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <label>
                <h2>Confirm Password</h2>
                <FormControl isInvalid={!!errors.confirmPassword}>
                    <Input {...register('confirmPassword')} type="text" placeholder="Cofirm a new password" />
                    <FormErrorMessage>{errors.confirmPassword?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <Button disabled={isLoading} isTheme={true}>Save</Button>
        </form>
    )
}

export default UpdatePasswordForm