import { Modal } from './Modal'

function ModalDeleteConfirmation({isOpen, onClose}) {
    return ( 
        <>
        <Modal isOpen={isOpen} onClose={onClose} variant="drawer" side="left">
            Content
        </Modal>
        </>
     )
}

export default ModalDeleteConfirmation