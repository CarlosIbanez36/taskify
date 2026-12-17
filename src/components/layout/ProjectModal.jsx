import React, { useState, useEffect, useCallback } from "react";
import Input from "../common/Input";
import Textarea from "../common/Textarea";
import Button from "../common/Button";
import "./ProjectModal.css";

export function ProjectModal({ isOpen, onClose, onSave }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [error, setError] = useState("");

  const resetAndClose = useCallback(() => {
    setTitle("");
    setDescription("");
    setError("");
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        resetAndClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, resetAndClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError("El nombre del proyecto es obligatorio.");
      return;
    }

    onSave({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
    });

    resetAndClose();
  };

  return (
    <div className="project-modal__overlay" onClick={resetAndClose}>
      <div className="project-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="project-modal__title">Nuevo proyecto</h2>

        <form className="project-modal__form" onSubmit={handleSubmit}>
          <Input
            label="Nombre del proyecto"
            name="title"
            value={title}
            onChange={(e) => {
              setTitle(e.target.value);
              if (error) setError("");
            }}
            placeholder="Ej. Rediseño web"
            error={error}
            required
          />

          <Textarea
            label="Descripción"
            name="description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe brevemente el proyecto..."
          />

          <div className="project-modal__actions">
            <Button type="button" variant="secondary" onClick={resetAndClose}>
              Cancelar
            </Button>
            <Button type="submit" variant="primary">
              Guardar proyecto
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProjectModal;
