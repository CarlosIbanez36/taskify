import Button from './Button'
import { Modal } from './Modal'
import styles from './ModalDeleteConfirmation.module.css';


function ModalDeleteConfirmation({isOpen, onClose, onConfirm, title, message}) {
    return ( 
        <>
        <Modal 
        isOpen={isOpen} 
        onClose={onClose} 
        title={title || "¿Seguro que quieres eliminar?"}
        >
            <div className={styles.contentBox}>
                {message || "¿Estás seguro de que lo quieres eliminar?"}
            </div>
            <div className={styles.buttonBox}>
                <Button onClick={onClose} variant='secondary'>Cancelar</Button>
                <Button onClick={onConfirm} variant='danger'>Confirmar</Button>
            </div>
        </Modal>
        </>
     )
}

export default ModalDeleteConfirmation