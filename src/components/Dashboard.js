import React, { useState, useEffect } from 'react';
import { Card, Row, Col, Statistic, Typography, Spin, Alert } from 'antd';
import { UserOutlined, ClockCircleOutlined, CheckCircleOutlined } from '@ant-design/icons';

import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
dayjs.extend(utc);


import adminAPI from '../api/admin';
import sessionAPI from '../api/sessions';

const { Title } = Typography;

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [activeSession, setActiveSession] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [statsData, sessionData] = await Promise.all([
        adminAPI.getStats(),
        sessionAPI.getActiveSession()
      ]);
      
      setStats(statsData);
      setActiveSession(sessionData.is_active ? sessionData.session : null);
    } catch (err) {
      setError('Failed to fetch dashboard data');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <Spin size="large" />
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-500">
      <Title level={3}>Dashboard Overview</Title>
      
      {error && (
        <Alert message={error} type="error" showIcon className="mb-6" />
      )}

      {activeSession && (
        <Alert
          message="Active Session Detected"
          description={
            <div>
              <p>Subject: <strong>{activeSession.subject}</strong></p>
              {/* <p>Started: {new Date(activeSession.start_time).toLocaleString()}</p> */}
              <p>Started: {dayjs.utc(activeSession.start_time).local().format('DD/MM/YYYY, hh:mm:ss A')}</p>

            </div>
          }
          type="success"
          showIcon
          className="mb-6"
        />
      )}

      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} lg={8}>
          <Card bordered={false} className="shadow-sm hover:shadow-md transition-shadow">
            <Statistic
              title="Total Students"
              value={stats?.total_students || 0}
              prefix={<UserOutlined className="text-blue-500" />}
              valueStyle={{ color: '#1890ff' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={8}>
          <Card bordered={false} className="shadow-sm hover:shadow-md transition-shadow">
            <Statistic
              title="Active Session"
              value={activeSession ? 'Running' : 'None'}
              prefix={<ClockCircleOutlined className={activeSession ? 'text-green-500' : 'text-gray-400'} />}
              valueStyle={{ color: activeSession ? '#3f8600' : '#999' }}
            />
          </Card>
        </Col>
        
        <Col xs={24} sm={12} lg={8}>
          <Card bordered={false} className="shadow-sm hover:shadow-md transition-shadow">
            <Statistic
              title="System Status"
              value="ONLINE"
              prefix={<CheckCircleOutlined className="text-green-500" />}
              valueStyle={{ color: '#3f8600' }}
            />
          </Card>
        </Col>
      </Row>

      <Card title="Quick Guidelines" className="mt-6 shadow-sm">
        <ul className="list-disc pl-5 space-y-2 text-gray-600">
          <li>Start a session in the <strong>Live Session</strong> tab to begin attendance tracking</li>
          <li>Ensure proper lighting for optimal facial recognition</li>
          <li>Check the <strong>Reports</strong> tab for attendance logs</li>
          <li>Manage students in the <strong>Students</strong> tab</li>
        </ul>
      </Card>
    </div>
  );
};

export default Dashboard;