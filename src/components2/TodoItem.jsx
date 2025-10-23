import React, { useState } from 'react';

function TodoItem({ todo, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [isUpdating, setIsUpdating] = useState(false);

  const handleSave = async () => {
    if (!editTitle.trim()) {
      alert('Le titre ne peut pas être vide');
      return;
    }

    setIsUpdating(true);
    try {
      await onUpdate(todo.id, {
        ...todo,
        title: editTitle.trim(),
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setIsEditing(false);
  };

  const handleToggleComplete = async () => {
    setIsUpdating(true);
    try {
      await onUpdate(todo.id, {
        ...todo,
        completed: !todo.completed,
      });
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette tâche ?')) {
      await onDelete(todo.id);
    }
  };

  return (
    <div className={`todo-item ${todo.completed ? 'completed' : ''} ${isUpdating ? 'updating' : ''}`}>
      {isEditing ? (
        <div className="edit-mode">
          <input
            type="text"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            className="edit-input"
            disabled={isUpdating}
          />
          <div className="edit-actions">
            <button 
              onClick={handleSave} 
              disabled={isUpdating || !editTitle.trim()}
              className="btn btn-success"
            >
              {isUpdating ? '...' : '✓'}
            </button>
            <button 
              onClick={handleCancel} 
              disabled={isUpdating}
              className="btn btn-secondary"
            >
              ✕
            </button>
          </div>
        </div>
      ) : (
        <div className="view-mode">
          <div className="todo-content">
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={handleToggleComplete}
              disabled={isUpdating}
              className="todo-checkbox"
            />
            <span className="todo-title">{todo.title}</span>
          </div>
          <div className="todo-actions">
            <button 
              onClick={() => setIsEditing(true)}
              disabled={isUpdating}
              className="btn btn-outline"
            >
              ✏️
            </button>
            <button 
              onClick={handleDelete}
              disabled={isUpdating}
              className="btn btn-danger"
            >
              🗑️
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default TodoItem;