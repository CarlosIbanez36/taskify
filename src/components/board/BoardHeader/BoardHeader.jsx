import { useState } from 'react';
import styles from './BoardHeader.module.css';

// Recibimos el objeto 'project' desde App.jsx
function BoardHeader({ project }) {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className={styles.header}>
            <div className={styles.container1}>
                {/* Mostramos project.nombre */}
                <span className={styles.NomPrograma}>
                    {project ? project.nombre : 'Sin proyecto'}
                </span>
                
                <div className={styles.actions}>
                    <button className={styles.item}>+ Añadir Tarea</button>

                    <div className={styles.dropdownWrapper}>
                        {menuOpen && (
                            <div className={styles.dropdownMenu}>
                                {/* Opciones comentadas */}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </header>
    );
}

export default BoardHeader;