import React, { useState } from 'react';

function TodoForm({ onAddTodo }) {
  const [title, setTitle] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!title.trim()) {
      alert('Veuillez entrer un titre pour la tâche');
      return;
    }

    setIsSubmitting(true);

    try {
      const newTodo = {
        title: title.trim(),
        completed: false,
      };

      await onAddTodo(newTodo);
      setTitle(''); // Reset du formulaire
    } catch (error) {
      console.error('Erreur:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="todo-form">
      <div className="form-group">
        <input
          type="text"
          placeholder="Nouvelle tâche..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          disabled={isSubmitting}
          className="form-input"
        />
        <button 
          type="submit" 
          disabled={isSubmitting || !title.trim()}
          className="btn btn-primary"
        >
          {isSubmitting ? 'Ajout...' : 'Ajouter'}
        </button>
      </div>
    </form>
  );
}

export default TodoForm;