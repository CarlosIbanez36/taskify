import { useState, useEffect } from 'react';
import styles from './Sidebar.module.css';
import IconButton from "../common/IconButton/IconButton";
import { ICONS } from "../common/Icon/icons";
import ModalDeleteConfirmation from '../common/ModalDeleteConfirmation';

// 1. Recibimos proyectos, activeProjectId y onSelectProject desde App.jsx
function Sidebar({ proyectos, activeProjectId, onSelectProject, darkMode, onToggleDarkMode, onDeleteProject }) {
    const [isOpen, setIsOpen] = useState(window.innerWidth > 1024);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [currentProject, setCurrentProject] = useState(null);

    useEffect(() => {
        if (!isModalOpen) 
        setCurrentProject(null)
    }, [isModalOpen])

    function handleConfirmDelete () {
        setIsModalOpen(false)
        onDeleteProject(currentProject.id)
    }
    
    function handleDeleteClick (project) {
        setIsModalOpen(true)
        setCurrentProject(project)
    }

    function handleEditClick () {

    }

    // const tieneNotificaciones = true;
    // const numNotificaciones = 3;

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth <= 1024) {
                setIsOpen(false);
                console.log("Cerrar")
                console.log(isOpen)
            } else {
                setIsOpen(true);
                console.log("Abrir")
            }
        };
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    const toggleSidebar = () => setIsOpen(!isOpen);

    // Reutilizamos el SVG del logo para escritorio y barra superior móvil/tablet
    const LogoTaskify = () => (
        <div className={styles.logo}>
            <svg className={styles.logoIcon} aria-hidden="true" focusable="false" role="img" xmlns="http://w3.org" viewBox="0 0 576 512">
                <path fill="currentColor" d="M264.5 5.2c14.9-6.9 32.1-6.9 47 0l218.6 101c8.5 3.9 13.9 12.4 13.9 21.8s-5.4 17.9-13.9 21.8l-218.6 101c-14.9 6.9-32.1 6.9-47 0L45.9 149.8C37.4 145.8 32 137.3 32 128s5.4-17.9 13.9-21.8L264.5 5.2zM476.9 209.6l53.2 24.6c8.5 3.9 13.9 12.4 13.9 21.8s-5.4 17.9-13.9 21.8l-218.6 101c-14.9 6.9-32.1 6.9-47 0L45.9 277.8C37.4 273.8 32 265.3 32 256s5.4-17.9 13.9-21.8l53.2-24.6 152 70.2c23.4 10.8 50.4 10.8 73.8 0l152-70.2zm-152 198.2l152-70.2 53.2 24.6c8.5 3.9 13.9 12.4 13.9 21.8s-5.4 17.9-13.9 21.8l-218.6 101c-14.9 6.9-32.1 6.9-47 0L45.9 405.8C37.4 401.8 32 393.3 32 384s5.4-17.9 13.9-21.8l53.2-24.6 152 70.2c23.4 10.8 50.4 10.8 73.8 0z" />
            </svg>
            <span><b>Taskify</b></span>
        </div>
    );

    return (
        <>
            {/* BARRA SUPERIOR (Solo visible en Tablet y Móvil <= 1024px) */}
            <div className={styles.mobileTopBar}>
                <div className={styles.mobileLeft}>
                    <button onClick={toggleSidebar} className={styles.toggleBtn} title="Abrir menú">
                        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12" />
                            <line x1="3" y1="6" x2="21" y2="6" />
                            <line x1="3" y1="18" x2="21" y2="18" />
                        </svg>
                    </button>
                    <LogoTaskify />
                </div>
            </div>

            {/* Fondo oscuro al abrir el menú en Tablet/Móvil */}
            {isOpen && <div className={styles.backdrop} onClick={toggleSidebar} />}

            {/* BARRA LATERAL */}
            <aside className={`${styles.sidebar} ${!isOpen ? styles.collapsed : ''}`}>
                <div className={styles.container1}>
                    {isOpen && <LogoTaskify />}

                    <button onClick={toggleSidebar} className={styles.toggleBtn} title={isOpen ? "Ocultar menú" : "Mostrar menú"}>
                        <svg className={`${styles.icon} ${!isOpen ? styles.iconRotated : ''}`} aria-hidden="true" focusable="false" role="img" xmlns="http://w3.org" viewBox="0 0 512 512">
                            <path fill="currentColor" d="M41.4 233.4c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L109.3 256 246.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0l-160 160zm352-160l-160 160c-12.5 12.5-12.5 32.8 0 45.3l160 160c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L301.3 256 438.6 118.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0z" />
                        </svg>
                    </button>
                </div>

                {/* <nav className={styles.menuPrincipal}>
                    <button className={styles.menuItem} title="Notificaciones">
                        <div className={styles.iconWrapper}>
                            <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                                <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                            </svg>
                            {!isOpen && tieneNotificaciones && <span className={styles.dotBadge}></span>}
                        </div>
                        {isOpen && <span>Notificaciones</span>}
                        {isOpen && tieneNotificaciones && <span className={styles.badge}>{numNotificaciones}</span>}
                    </button>

                    <button className={styles.menuItem} title="Reportes">
                        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="18" y1="20" x2="18" y2="10" />
                            <line x1="12" y1="20" x2="12" y2="4" />
                            <line x1="6" y1="20" x2="6" y2="14" />
                        </svg>
                        {isOpen && <span>Reportes</span>}
                    </button>

                    <button className={styles.menuItem} title="Opciones">
                        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="12" cy="12" r="3" />
                            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
                        </svg>
                        {isOpen && <span>Opciones</span>}
                    </button>
                </nav> */}

                <hr className={styles.divider} />

                <div className={styles.proyectosSection}>
                    {isOpen && <span className={styles.sectionTitle}>Proyectos</span>}

                    <ul className={styles.projectList}>
                        {proyectos.map((proyecto) => (
                            <li key={proyecto.id} className={styles.projectItem}>
                                <button
                                    onClick={() => {
                                        // 2. Llamamos a la función del padre para cambiar el proyecto activo
                                        onSelectProject(proyecto.id);
                                        if (window.innerWidth <= 1024) setIsOpen(false);
                                    }}
                                    className={`${styles.projectBtn} ${activeProjectId === proyecto.id ? styles.activeProject : ''}`}
                                    title={proyecto.name}
                                >
                                    {isOpen ? (
                                        <>
                                            <span className={styles.bullet} aria-hidden="true" />
                                            <span className={styles.truncate}>{proyecto.name}</span>
                                        </>
                                    ) : (
                                        <span className={styles.projectInitial}>
                                            {proyecto.name.charAt(0).toUpperCase()}
                                        </span>
                                    )}
                                </button>
                                <div className={styles.iconProyects}>
                                    <IconButton icon={ICONS.PENCIL} onClick={handleDeleteClick} title={`Editar ${proyecto.name}`} label={`Editar ${proyecto.name}`} />
                                    <IconButton icon={ICONS.TRASH} onClick={() => handleDeleteClick(proyecto)} variant="danger" title={`Eliminar ${proyecto.name}`} label={`Eliminar ${proyecto.name}`} />
                                </div>
                            </li>
                        ))}
                    </ul>

                    <ModalDeleteConfirmation isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} onConfirm={handleConfirmDelete}/>

                    <button className={styles.addBtn} title="Añadir proyecto">
                        <svg className={styles.iconSmall} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <line x1="12" y1="5" x2="12" y2="19" />
                            <line x1="5" y1="12" x2="19" y2="12" />
                        </svg>
                        {isOpen && <span>Añadir proyecto</span>}
                    </button>
                </div>

                <div className={styles.footerMenu}>
                    <hr className={styles.divider} />
                    {/* 2. Conectamos onClick y cambiamos title, icono y texto */}
                    <button 
                        onClick={onToggleDarkMode} 
                        className={styles.menuItem} 
                        title={darkMode ? "Modo claro" : "Modo oscuro"}
                    >
                        {darkMode ? (
                            /* Icono del SOL (cuando está en modo oscuro) */
                            <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <circle cx="12" cy="12" r="5" />
                                <line x1="12" y1="1" x2="12" y2="3" />
                                <line x1="12" y1="21" x2="12" y2="23" />
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
                                <line x1="1" y1="12" x2="3" y2="12" />
                                <line x1="21" y1="12" x2="23" y2="12" />
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
                            </svg>
                        ) : (
                            /* Icono de la LUNA (cuando está en modo claro) */
                            <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                            </svg>
                        )}
                        {isOpen && <span>{darkMode ? "Modo claro" : "Modo oscuro"}</span>}
                    </button>

                    <button className={`${styles.menuItem} ${styles.logoutBtn}`} title="Salir">
                        <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                            <polyline points="16 17 21 12 16 7" />
                            <line x1="21" y1="12" x2="9" y2="12" />
                        </svg>
                        {isOpen && <span>Salir</span>}
                    </button>
                </div>
            </aside>
        </>
    );
}

export default Sidebar;