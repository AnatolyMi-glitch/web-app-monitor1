import { useState } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout, Menu, Typography } from 'antd';
import { DashboardOutlined, CloudServerOutlined, AlertOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const queryClient = new QueryClient();

export function App() {
  const [activeTab, setActiveTab] = useState<'dashboard' | 'monitors' | 'incidents'>('dashboard');

  const pageConfig = {
    dashboard: {
      title: 'Обзор системы',
      content: 'Здесь будут графики и сводная статистика доступности.',
    },
    monitors: {
      title: 'Отслеживаемые сервисы',
      content: 'Список URL-адресов и статус-коды ответов.',
    },
    incidents: {
      title: 'Журнал инцидентов',
      content: 'История сбоев и превышений времени отклика.',
    },
  };

  return (
    <QueryClientProvider client={queryClient}>
      <Layout style={{ minHeight: '100vh' }}>
        <Sider theme="dark" width={220}>
          <div style={{ padding: '16px', color: 'white', fontWeight: 'bold', fontSize: '18px' }}>
            AppMonitor
          </div>
          <Menu
            theme="dark"
            mode="inline"
            selectedKeys={[activeTab]}
            onClick={(e) => setActiveTab(e.key as 'dashboard' | 'monitors' | 'incidents')}
            items={[
              { key: 'dashboard', icon: <DashboardOutlined />, label: 'Дашборд' },
              { key: 'monitors', icon: <CloudServerOutlined />, label: 'Сервисы' },
              { key: 'incidents', icon: <AlertOutlined />, label: 'Инциденты' },
            ]}
          />
        </Sider>
        <Layout>
          <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center' }}>
            <Title level={4} style={{ margin: 0 }}>{pageConfig[activeTab].title}</Title>
          </Header>
          <Content style={{ margin: '24px', padding: '24px', background: '#fff', borderRadius: '8px' }}>
            {pageConfig[activeTab].content}
          </Content>
        </Layout>
      </Layout>
    </QueryClientProvider>
  );
}

export default App;
