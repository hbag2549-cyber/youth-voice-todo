import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHome, FaUsers, FaCheckSquare, FaCog, FaSignOutAlt } from 'react-icons/fa';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="bg-gradient-to-r from-indigo-600 to-blue-600 text-white shadow-lg">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-2xl font-bold flex items-center">
          🎯 청년의 목소리
        </Link>
        
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 hover:bg-indigo-700 px-3 py-2 rounded">
            <FaHome /> 대시보드
          </Link>
          <Link to="/community" className="flex items-center gap-2 hover:bg-indigo-700 px-3 py-2 rounded">
            <FaUsers /> 커뮤니티
          </Link>
          <Link to="/todos" className="flex items-center gap-2 hover:bg-indigo-700 px-3 py-2 rounded">
            <FaCheckSquare /> 할 일
          </Link>
          {user?.role === 'admin' && (
            <Link to="/admin" className="flex items-center gap-2 hover:bg-red-600 px-3 py-2 rounded bg-red-500">
              <FaCog /> 관리자
            </Link>
          )}
          <div className="flex items-center gap-3 border-l pl-4">
            <span className="text-sm">{user?.displayName || user?.username}</span>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 hover:bg-indigo-700 px-3 py-2 rounded"
            >
              <FaSignOutAlt /> 로그아웃
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
