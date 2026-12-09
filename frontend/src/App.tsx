import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Layout, Menu, Typography } from 'antd';
import { DashboardOutlined, CloudServerOutlined, AlertOutlined } from '@ant-design/icons';

const { Header, Sider, Content } = Layout;
const { Title } = Typography;

const queryClient = new QueryClient();

export function App() {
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
            defaultSelectedKeys={['dashboard']}
            items={[
              { key: 'dashboard', icon: <DashboardOutlined />, label: 'Дашборд' },
              { key: 'monitors', icon: <CloudServerOutlined />, label: 'Сервисы' },
              { key: 'incidents', icon: <AlertOutlined />, label: 'Инциденты' },
            ]}
          />
        </Sider>
        <Layout>
          <Header style={{ background: '#fff', padding: '0 24px', display: 'flex', alignItems: 'center' }}>
            <Title level={4} style={{ margin: 0 }}>Обзор системы</Title>
          </Header>
          <Content style={{ margin: '24px', padding: '24px', background: '#fff', borderRadius: '8px' }}>
            Здесь будут графики и список отслеживаемых веб-приложений.
          </Content>
        </Layout>
      </Layout>
    </QueryClientProvider>
  );
}

export default App;
