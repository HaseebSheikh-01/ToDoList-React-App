import React, { useState, useEffect } from 'react';
import type { Todo } from '../types';
import axios from 'axios';

const TodoList: React.FC = () => {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [newTodo, setNewTodo] = useState({ title: '', description: '' });
  const [editingTodo, setEditingTodo] = useState<Todo | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      const response = await axios.get('/todos');
      setTodos(response.data);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const createTodo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTodo.title.trim()) return;

    try {
      const response = await axios.post('/todos', newTodo);
      setTodos([response.data, ...todos]);
      setNewTodo({ title: '', description: '' });
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create todo');
    }
  };

  const updateTodo = async (todo: Todo) => {
    try {
      const response = await axios.put(`/todos/${todo.id}`, todo);
      setTodos(todos.map(t => t.id === todo.id ? response.data : t));
      setEditingTodo(null);
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to update todo');
    }
  };

  const deleteTodo = async (id: string) => {
    try {
      await axios.delete(`/todos/${id}`);
      setTodos(todos.filter(t => t.id !== id));
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to delete todo');
    }
  };

  const toggleStatus = async (todo: Todo) => {
    const newStatus: Todo['status'] = todo.status === 'completed' ? 'pending' : 'completed';
    const updatedTodo = { ...todo, status: newStatus };
    await updateTodo(updatedTodo);
  };

  if (loading) {
    return <div className="text-center py-8">Loading...</div>;
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">My Todo List</h1>
      
      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Add new todo form */}
      <form onSubmit={createTodo} className="mb-8 bg-white p-6 rounded-lg shadow">
        <h2 className="text-xl font-semibold mb-4">Add New Todo</h2>
        <div className="space-y-4">
          <div>
            <input
              type="text"
              placeholder="Todo title"
              value={newTodo.title}
              onChange={(e) => setNewTodo({ ...newTodo, title: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              required
            />
          </div>
          <div>
            <textarea
              placeholder="Description (optional)"
              value={newTodo.description}
              onChange={(e) => setNewTodo({ ...newTodo, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-indigo-500"
              rows={3}
            />
          </div>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700"
          >
            Add Todo
          </button>
        </div>
      </form>

      {/* Todo list */}
      <div className="space-y-4">
        {todos.map((todo) => (
          <div key={todo.id} className="bg-white p-6 rounded-lg shadow">
            {editingTodo?.id === todo.id ? (
              <div className="space-y-4">
                <input
                  type="text"
                  value={editingTodo.title}
                  onChange={(e) => setEditingTodo({ ...editingTodo, title: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <textarea
                  value={editingTodo.description}
                  onChange={(e) => setEditingTodo({ ...editingTodo, description: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  rows={3}
                />
                <div className="flex space-x-2">
                  <button
                    onClick={() => updateTodo(editingTodo)}
                    className="bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingTodo(null)}
                    className="bg-gray-600 text-white px-4 py-2 rounded-md hover:bg-gray-700"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between">
                  <h3 className={`text-lg font-semibold ${todo.status === 'completed' ? 'line-through text-gray-500' : ''}`}>
                    {todo.title}
                  </h3>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => toggleStatus(todo)}
                      className={`px-3 py-1 rounded text-sm ${
                        todo.status === 'completed' 
                          ? 'bg-yellow-500 text-white hover:bg-yellow-600' 
                          : 'bg-green-500 text-white hover:bg-green-600'
                      }`}
                    >
                      {todo.status === 'completed' ? 'Mark Pending' : 'Mark Complete'}
                    </button>
                    <button
                      onClick={() => setEditingTodo(todo)}
                      className="bg-blue-500 text-white px-3 py-1 rounded text-sm hover:bg-blue-600"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => deleteTodo(todo.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded text-sm hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </div>
                </div>
                {todo.description && (
                  <p className="text-gray-600 mt-2">{todo.description}</p>
                )}
                <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
                  <span>Status: {todo.status}</span>
                  <span>Created: {new Date(todo.created_at).toLocaleDateString()}</span>
                </div>
              </div>
            )}
          </div>
        ))}
        
        {todos.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No todos yet. Create your first todo above!
          </div>
        )}
      </div>
    </div>
  );
};

export default TodoList; 