import styles from './EditUserInfoForm.module.scss'
import { Alert, Button, InputGroup, isFetchBaseQueryError } from '@/shared'
import { profile } from '@/shared'
import { FormControl, FormErrorMessage } from '@chakra-ui/react'
import { useForm } from 'react-hook-form';
import { EditFormSchema, type IEdit } from '../../models'
import { zodResolver } from '@hookform/resolvers/zod'
import { updateUser } from '@/entities';
import { useUserEditMutation } from '../../api';
import { useDispatch } from 'react-redux';

const EditUserInfoForm = () => {
    const [fetchEdit, { isLoading, isError, isSuccess }] = useUserEditMutation();
    const dispatch = useDispatch();

    const {
        register,
        handleSubmit,
        formState: { errors },
        setError,
        reset
    } = useForm<IEdit>({
        defaultValues: {
            fullName: '',
        },
        resolver: zodResolver(EditFormSchema),
        mode: 'all'
    })

    const onSubmit = async (userInfo: IEdit) => {
        const result = await fetchEdit(userInfo)

        if (result.data) {
            dispatch(updateUser({fullName: result.data.fullName}));
            localStorage.setItem('user', JSON.stringify(result.data))      
            reset()      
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
                isSuccess && <Alert description={'Your full name has been successfully changed'} status='success'/>
            }
            {
                isError && <Alert description={errors.root?.message || 'Please, try again'} status='error'/>
            }
            <label>
                <h2>Your New Full Name</h2>
                <FormControl isInvalid={!!errors.fullName}>
                    <InputGroup {...register('fullName')} type="text" img={profile} placeholder="Enter your new full name" />
                    <FormErrorMessage>{errors.fullName?.message}</FormErrorMessage>
                </FormControl>
            </label>
            <Button disabled={isLoading} isTheme={true}>Save</Button>   
        </form>
    )
}

export default EditUserInfoForm