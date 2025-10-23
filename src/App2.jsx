import React, { useState, useEffect } from 'react';
import './App2.css';
import TodoForm from './components2/TodoForm';
import TodoList from './components2/TodoList';
import Pagination from './components2/Pagination';

function App() {
  const [todos, setTodos] = useState([]);
  const [filteredTodos, setFilteredTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [todosPerPage] = useState(10);

  // Charger les tâches initiales
  useEffect(() => {
    fetchTodos();
  }, []);

  // Filtrer les tâches quand la recherche change
  useEffect(() => {
    const filtered = todos.filter(todo =>
      todo.title.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredTodos(filtered);
    setCurrentPage(1);
  }, [searchTerm, todos]);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await fetch('https://jsonplaceholder.typicode.com/todos?userId=1');
      
      if (!response.ok) {
        throw new Error('Erreur lors du chargement des tâches');
      }
      
      const data = await response.json();
      setTodos(data);
      setFilteredTodos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Ajouter une nouvelle tâche
  const addTodo = async (newTodo) => {
    try {
      const response = await fetch('https://jsonplaceholder.typicode.com/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...newTodo,
          userId: 1,
          id: Date.now(), // ID temporaire
        }),
      });

      if (!response.ok) throw new Error('Erreur lors de l\'ajout');

      const createdTodo = await response.json();
      
      // Mise à jour optimiste de l'état local
      setTodos(prevTodos => [createdTodo, ...prevTodos]);
      
    } catch (err) {
      setError(err.message);
    }
  };

  // Modifier une tâche
  const updateTodo = async (id, updatedTodo) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(updatedTodo),
      });

      if (!response.ok) throw new Error('Erreur lors de la modification');

      const updatedData = await response.json();
      
      setTodos(prevTodos =>
        prevTodos.map(todo =>
          todo.id === id ? { ...todo, ...updatedData } : todo
        )
      );
      
    } catch (err) {
      setError(err.message);
    }
  };

  // Supprimer une tâche
  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Erreur lors de la suppression');

      // Mise à jour optimiste
      setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
      
    } catch (err) {
      setError(err.message);
    }
  };

  // Pagination
  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = filteredTodos.slice(indexOfFirstTodo, indexOfLastTodo);
  const totalPages = Math.ceil(filteredTodos.length / todosPerPage);

  if (loading) {
    return (
      <div className="app">
        <div className="loading">Chargement des tâches...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <div className="error">Erreur: {error}</div>
        <button onClick={fetchTodos}>Réessayer</button>
      </div>
    );
  }

  return (
    <div className="app">
      <header className="app-header">
        <h1>Gestionnaire de Tâches</h1>
        <p>CRUD complet avec React et API</p>
      </header>

      <main className="app-main">
        <TodoForm onAddTodo={addTodo} />
        
        <div className="search-section">
          <input
            type="text"
            placeholder="Rechercher une tâche..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <span className="search-count">
            {filteredTodos.length} tâche(s) trouvée(s)
          </span>
        </div>

        <TodoList
          todos={currentTodos}
          onUpdateTodo={updateTodo}
          onDeleteTodo={deleteTodo}
        />

        {totalPages > 1 && (
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        )}
      </main>
    </div>
  );
}

export default App;