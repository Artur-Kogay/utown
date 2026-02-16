import styles from './EditWorkingHours.module.scss'
import { Button, TimeInput } from '@/shared'
import { Switch } from '@chakra-ui/react'
import { useDispatch, useSelector } from 'react-redux'
import { type RootState } from '@/app'
import { useEffect, type FC } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { EditWorkingHoursFormSchema, type IEditWorkingHoursForm } from '../models'
import { setWorkingHours } from '@/entities'

interface Props {
    day: string
}

const EditWorkingHoursForm: FC<Props> = ({day}) => {
    const dispatch = useDispatch();
    const workingHours = useSelector((state: RootState) => state.workingHours.workingHours.find(item => item.day === day));

      const {
            register,
            handleSubmit,
            watch,
            formState: { errors },
            setValue,
            setError,
        } = useForm<IEditWorkingHoursForm>({
            defaultValues: {
                from: workingHours?.from || '00:00',
                to: workingHours?.to || '00:00',
                isDayOff: workingHours?.isDayOff || false
            },
            resolver: zodResolver(EditWorkingHoursFormSchema),
        })

        const isDayOff = watch('isDayOff')

        const onHandleSubmit = (data: IEditWorkingHoursForm) => {
            const formData = {day, ...data}
            dispatch(setWorkingHours(formData))
        }

        useEffect(() => {
            if(isDayOff) {
                setValue('from', '00:00')
                setValue('to', '00:00')
            }
        }, [isDayOff, setValue])

    return (
        <form onSubmit={handleSubmit(onHandleSubmit)} className={styles['edit-hours-form']}>
            <TimeInput {...register('from')} text='Start time' disabled={isDayOff ? isDayOff : false} />
            <TimeInput {...register('to')} text='End time' disabled={isDayOff ? isDayOff : false} />

            <div className={styles.switcher}>
                <h2>Mark is day off</h2>
                <Switch {...register('isDayOff')} size={'lg'} />
            </div>
            <Button isTheme={true}>Save</Button>
        </form>
    )
}

export default EditWorkingHoursForm