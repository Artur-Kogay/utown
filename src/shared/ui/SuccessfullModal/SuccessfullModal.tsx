import { Modal, ModalBody, ModalContent, ModalFooter, ModalOverlay } from '@chakra-ui/react'
import styles from './SuccessfullModal.module.scss'
import Button from '../Button/Button';
import type { FC } from 'react';
import { successfullUser } from '../../assets';

interface Props {
    isOpen: boolean,
    onClose: () => void,
    title: string,
    description: string,
    fc: () => void
}

const SuccessfullModal: FC<Props> = ({ isOpen, onClose, title, description, fc }) => {

    return (
        <Modal isOpen={isOpen} onClose={onClose} isCentered motionPreset='slideInBottom'>
            <ModalOverlay />
            <ModalContent className={styles.modal}>
                <ModalBody>
                    <div className={styles.modal_image}>
                        <img src={successfullUser} alt="succesfull" />
                        <div></div>
                        <h2 className={styles.modal_title}>{title}</h2>
                    </div>

                    <p className={styles.modal_desc}>{description}</p>

                </ModalBody>

                <ModalFooter>
                    <Button isTheme={true} fc={fc}>
                        Close
                    </Button>
                </ModalFooter>
            </ModalContent>
        </Modal>
    )
}

export default SuccessfullModal