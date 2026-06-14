import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { FaAlertTriangle, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

function AdminPanel({ user }) {
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const token = localStorage.getItem('token');
      const response = await axios.get('/api/v1/reports', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setReports(response.data.data);
    } catch (error) {
      console.error('Failed to fetch reports');
    } finally {
      setLoading(false);
    }
  };

  const handleReviewReport = async (reportId, action) => {
    try {
      const token = localStorage.getItem('token');
      await axios.put(
        `/api/v1/reports/${reportId}/review`,
        { action, notes: `${action} applied` },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setReports(reports.filter(r => r._id !== reportId));
    } catch (error) {
      console.error('Failed to review report');
    }
  };

  if (loading) return <div className="text-center py-20">로딩 중...</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 to-orange-100 p-6">
      <div className="container mx-auto">
        <h1 className="text-4xl font-bold text-red-800 mb-8">⚙️ 관리자 패널 - 신고 관리</h1>

        <div className="grid grid-cols-1 gap-6">
          {reports.length === 0 ? (
            <div className="bg-white rounded-lg shadow-lg p-8 text-center">
              <FaCheckCircle className="text-4xl text-green-500 mx-auto mb-4" />
              <p className="text-gray-600 text-lg">신고가 없습니다!</p>
            </div>
          ) : (
            reports.map(report => (
              <div key={report._id} className="bg-white rounded-lg shadow-lg p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-start gap-4">
                    <FaAlertTriangle className="text-2xl text-orange-500 mt-1" />
                    <div>
                      <h3 className="text-xl font-bold text-gray-800">신고 ID: {report._id.substring(0, 8)}</h3>
                      <p className="text-gray-600">대상: {report.targetType}</p>
                      <p className="text-gray-600">사유: {report.reason}</p>
                      <p className="text-gray-600">신고자: {report.reportedBy?.username}</p>
                      {report.description && <p className="text-gray-700 mt-2">설명: {report.description}</p>}
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                    report.status === 'pending' ? 'bg-yellow-200 text-yellow-800' :
                    report.status === 'reviewed' ? 'bg-blue-200 text-blue-800' :
                    'bg-gray-200 text-gray-800'
                  }`}>
                    {report.status}
                  </span>
                </div>

                {report.status === 'pending' && (
                  <div className="flex gap-2 mt-4">
                    <button
                      onClick={() => handleReviewReport(report._id, 'warning')}
                      className="px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white rounded-lg transition"
                    >
                      경고
                    </button>
                    <button
                      onClick={() => handleReviewReport(report._id, 'ban')}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg transition"
                    >
                      차단
                    </button>
                    <button
                      onClick={() => handleReviewReport(report._id, 'delete')}
                      className="px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg transition"
                    >
                      삭제
                    </button>
                    <button
                      onClick={() => handleReviewReport(report._id, 'no_action')}
                      className="px-4 py-2 bg-gray-500 hover:bg-gray-600 text-white rounded-lg transition"
                    >
                      조치 안함
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default AdminPanel;
