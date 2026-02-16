import styles from './Alert.module.scss'
import {
    Alert as ChakraAlert,
    AlertIcon,
    AlertTitle,
    AlertDescription,
    useDisclosure,
    CloseButton,
    Box,
    Collapse,
} from '@chakra-ui/react';
import type { FC } from 'react';

interface Props {
    description: string;
    status: 'info' | 'warning' | 'success' | 'error';
}

const Alert: FC<Props> = ({ description, status }) => {
    const {
        onClose,
        isOpen: isVisible
    } = useDisclosure({ defaultIsOpen: true })

    const titles = {
        success: 'Success',
        error: 'Oh no!',
        warning: 'Warning',
        info: 'Information'
    }

    return (
        <>
            {
                <Collapse className={styles.alert} in={isVisible} animateOpacity>
                    <ChakraAlert status={status} >
                        <AlertIcon />
                        <Box>
                            <AlertTitle>
                                {
                                    titles[status]
                                }
                            </AlertTitle>
                            <AlertDescription>{description}</AlertDescription>
                        </Box>
                        <CloseButton alignSelf='flex-start'
                            position='absolute'
                            right={-1}
                            top={-1}
                            onClick={onClose} />
                    </ChakraAlert>
                </Collapse>
            }

        </>
    )
}

export default Alert