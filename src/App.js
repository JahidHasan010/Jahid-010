import React, { useState } from 'react';
import { Routes, Route, Navigate, useLocation, useNavigate } from 'react-router-dom';
import { Layout, Menu, theme, ConfigProvider, Avatar, Badge, Typography, Space } from 'antd';
import {
  DashboardOutlined,
  VideoCameraOutlined,
  TeamOutlined,
  FileTextOutlined,
  UserOutlined,
  LogoutOutlined,
} from '@ant-design/icons';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import LiveSession from './components/LiveSession';
import StudentList from './components/StudentList';
import Reports from './components/Reports';
import { authAPI } from './api/auth';

const { Header, Content, Sider } = Layout;
const { Text } = Typography;

const AppLayout = ({ children }) => {
  const [collapsed, setCollapsed] = useState(false);
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    {
      key: '/dashboard',
      icon: <DashboardOutlined />,
      label: 'Dashboard',
    },
    {
      key: '/live',
      icon: <VideoCameraOutlined />,
      label: 'Live Session',
    },
    {
      key: '/students',
      icon: <TeamOutlined />,
      label: 'Students',
    },
    {
      key: '/reports',
      icon: <FileTextOutlined />,
      label: 'Reports',
    },
  ];

  const handleLogout = () => {
    authAPI.logout();
    window.location.reload();
  };

  const currentPage = menuItems.find(item => item.key === location.pathname)?.label || 'Dashboard';

  return (
    <Layout style={{ minHeight: '100vh' }}>
      <Sider
        collapsible
        collapsed={collapsed}
        onCollapse={setCollapsed}
        theme="dark"
        className="shadow-xl"
      >
        <div className="h-12 m-4 flex items-center justify-center">
          <div className="text-white font-bold text-lg">
            {collapsed ? 'SA' : 'Lincoln Presence™'}
          </div>
        </div>
        <Menu
          theme="dark"
          mode="inline"
          selectedKeys={[location.pathname]}
          items={menuItems}
          onClick={({ key }) => navigate(key)}
        />
      </Sider>

      <Layout>
        <Header
          style={{
            padding: '0 24px',
            background: colorBgContainer,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            boxShadow: '0 1px 4px rgba(0,21,41,.08)',
          }}
        >
          <Text strong className="text-lg">
            {currentPage}
          </Text>

          <Space size="middle">
            <Badge dot color="green">
              <Avatar
                shape="square"
                icon={<UserOutlined />}
                className="cursor-pointer"
              />
            </Badge>
            <Text className="hidden sm:inline">
              {authAPI.getCurrentUser()}
            </Text>
            <LogoutOutlined
              onClick={handleLogout}
              className="cursor-pointer text-gray-600 hover:text-red-500"
            />
          </Space>
        </Header>

        <Content style={{ margin: '24px 16px 0' }}>
          <div
            style={{
              padding: 24,
              minHeight: 'calc(100vh - 130px)',
              background: colorBgContainer,
              borderRadius: 8,
            }}
          >
            {children}
          </div>
        </Content>

        <footer className="text-center py-4 text-gray-400 text-xs border-t">
          Smart Attendance Management System ©{new Date().getFullYear()} - Lincoln University College, Malaysia
        </footer>
      </Layout>
    </Layout>
  );
};

const App = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(authAPI.isAuthenticated());

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <ConfigProvider
      theme={{
        token: {
          colorPrimary: '#1677ff',
          borderRadius: 8,
        },
      }}
    >
      <AppLayout>
        <Routes>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/live" element={<LiveSession />} />
          <Route path="/students" element={<StudentList />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </AppLayout>
    </ConfigProvider>
  );
};

export default App;