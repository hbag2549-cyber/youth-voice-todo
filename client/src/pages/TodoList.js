import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaPlus, FaTrash, FaEdit, FaCheck } from 'react-icons/fa';

function TodoList({ user }) {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ title: '', description: '', priority: 'medium', dueDate: '' });
  const [filter, setFilter] = useState('all');
  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, [filter]);

  const fetchTodos = async () => {
    try {
      const token = localStorage.getItem('token');
      const query = filter === 'completed' ? '?completed=true' : filter === 'pending' ? '?completed=false' : '';
      const response = await axios.get(`/api/v1/todos${query}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(response.data.data);
    } catch (error) {
      console.error('Failed to fetch todos');
    } finally {
      setLoading(false);
    }
  };

  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!formData.title.trim()) return;

    try {
      const token = localStorage.getItem('token');
      const response = await axios.post('/api/v1/todos', formData, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos([response.data.data, ...todos]);
      setFormData({ title: '', description: '', priority: 'medium', dueDate: '' });
    } catch (error) {
      alert('할 일 추가 실패');
    }
  };

  const handleToggleTodo = async (todo) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(`/api/v1/todos/${todo._id}`, { completed: !todo.completed }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setTodos(todos.map(t => t._id === todo._id ? { ...t, completed: !t.completed } : t));
    } catch (error) {
      console.error('Failed to update todo');
    }
  };

  const handleDeleteTodo = async (id) => {
    if (window.confirm('정말 삭제하시겠습니까?')) {
      try {
        const token = localStorage.getItem('token');
        await axios.delete(`/api/v1/todos/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        setTodos(todos.filter(t => t._id !== id));
      } catch (error) {
        console.error('Failed to delete todo');
      }
    }
  };

  if (loading) return <div className="text-center py-20">로딩 중...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-indigo-800 mb-8">📝 할 일 관리</h1>

        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <form onSubmit={handleAddTodo}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-3">
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                placeholder="할 일을 입력하세요"
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
                required
              />
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
              >
                <option value="low">낮음</option>
                <option value="medium">중간</option>
                <option value="high">높음</option>
              </select>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-indigo-500"
              />
              <button
                type="submit"
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-2 rounded-lg transition flex items-center justify-center gap-2"
              >
                <FaPlus /> 추가
              </button>
            </div>
          </form>

          <div className="flex gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'all' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              전체
            </button>
            <button
              onClick={() => setFilter('pending')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'pending' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              진행 중
            </button>
            <button
              onClick={() => setFilter('completed')}
              className={`px-4 py-2 rounded-lg transition ${
                filter === 'completed' ? 'bg-indigo-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
              }`}
            >
              완료됨
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {todos.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-12 text-center">
              <p className="text-gray-500 text-lg">할 일이 없습니다. 새로운 할 일을 추가하세요! 🚀</p>
            </div>
          ) : (
            todos.map(todo => (
              <div
                key={todo._id}
                className="bg-white rounded-lg shadow-lg p-4 flex items-center justify-between hover:shadow-xl transition"
              >
                <div className="flex items-center flex-1">
                  <button
                    onClick={() => handleToggleTodo(todo)}
                    className={`mr-4 text-2xl transition ${
                      todo.completed ? 'text-green-500' : 'text-gray-300 hover:text-indigo-500'
                    }`}
                  >
                    <FaCheck />
                  </button>
                  <div className="flex-1">
                    <p className={`text-lg font-semibold ${
                      todo.completed ? 'line-through text-gray-400' : 'text-gray-800'
                    }`}>
                      {todo.title}
                    </p>
                    {todo.description && <p className="text-gray-600 text-sm">{todo.description}</p>}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {todo.dueDate && (
                    <span className="text-sm text-gray-500">{new Date(todo.dueDate).toLocaleDateString('ko-KR')}</span>
                  )}
                  <span className={`px-3 py-1 rounded-full text-xs text-white font-semibold ${
                    todo.priority === 'high' ? 'bg-red-500' :
                    todo.priority === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}>
                    {todo.priority === 'high' ? '높음' : todo.priority === 'medium' ? '중간' : '낮음'}
                  </span>
                  <button
                    onClick={() => handleDeleteTodo(todo._id)}
                    className="text-red-500 hover:text-red-700 text-xl transition"
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default TodoList;
