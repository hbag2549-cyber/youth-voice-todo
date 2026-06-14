import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaCheckCircle, FaClock, FaFire } from 'react-icons/fa';

function Dashboard({ user }) {
  const [stats, setStats] = useState({ totalTodos: 0, completedTodos: 0, pendingTodos: 0 });
  const [recentTodos, setRecentTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/v1/todos?limit=100', {
        headers: { Authorization: `Bearer ${token}` }
      });

      const todos = response.data.data;
      const completed = todos.filter(t => t.completed).length;
      const pending = todos.filter(t => !t.completed).length;

      setStats({
        totalTodos: todos.length,
        completedTodos: completed,
        pendingTodos: pending
      });
      setRecentTodos(todos.slice(0, 5));
    } catch (error) {
      console.error('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <div className="text-center py-20">로딩 중...</div>;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-6">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-indigo-800 mb-8">환영합니다, {user?.displayName || user?.username}님! 👋</h1>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">전체 할 일</p>
                <p className="text-4xl font-bold text-indigo-600">{stats.totalTodos}</p>
              </div>
              <FaClock className="text-4xl text-indigo-300" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">완료된 할 일</p>
                <p className="text-4xl font-bold text-green-600">{stats.completedTodos}</p>
              </div>
              <FaCheckCircle className="text-4xl text-green-300" />
            </div>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm">진행 중</p>
                <p className="text-4xl font-bold text-orange-600">{stats.pendingTodos}</p>
              </div>
              <FaFire className="text-4xl text-orange-300" />
            </div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">최근 할 일</h2>
          {recentTodos.length === 0 ? (
            <p className="text-gray-500 text-center py-8">할 일이 없습니다. 새로운 할 일을 추가하세요!</p>
          ) : (
            <ul className="space-y-2">
              {recentTodos.map(todo => (
                <li key={todo._id} className="flex items-center p-3 bg-gray-50 rounded hover:bg-gray-100 transition">
                  <input type="checkbox" checked={todo.completed} readOnly className="mr-3" />
                  <span className={todo.completed ? 'line-through text-gray-400' : ''}>{todo.title}</span>
                  <span className={`ml-auto px-2 py-1 rounded text-xs text-white ${
                    todo.priority === 'high' ? 'bg-red-500' :
                    todo.priority === 'medium' ? 'bg-yellow-500' :
                    'bg-green-500'
                  }`}>
                    {todo.priority}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
