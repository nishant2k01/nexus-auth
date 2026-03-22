import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Layout, Menu, Typography, Card, Descriptions, Badge, Avatar, Button, message, Form, Input, Popconfirm, Statistic, Row, Col, Space } from 'antd';
import { UserOutlined, DashboardOutlined, SettingOutlined, LogoutOutlined, SecurityScanOutlined, CheckCircleOutlined, LockOutlined, DeleteOutlined } from '@ant-design/icons';
import { useNavigate } from 'react-router-dom';

const { Header, Content, Sider } = Layout;
const { Title, Text } = Typography;

const Dashboard = () => {
    const { user, logout, updatePassword, deleteAccount } = useContext(AuthContext);
    const [selectedMenu, setSelectedMenu] = useState('overview');
    const [form] = Form.useForm();
    const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await logout();
            message.success('Logged out successfully');
        } catch (error) {
            message.error('Logout failed');
        }
    };

    const onUpdatePassword = async (values) => {
        setIsUpdatingPassword(true);
        try {
            await updatePassword(values.currentPassword, values.newPassword);
            message.success('Password updated successfully');
            form.resetFields();
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to update password');
        } finally {
            setIsUpdatingPassword(false);
        }
    };

    const handleDeleteAccount = async () => {
        setIsDeleting(true);
        try {
            await deleteAccount();
            message.success('Account deactivated successfully');
            navigate('/login');
        } catch (error) {
            message.error('Failed to deactivate account');
        } finally {
            setIsDeleting(false);
        }
    };

    const renderOverview = () => (
        <div className="animate-fade-in transition-all duration-300">
            <div className="mb-6 flex items-center justify-between">
                <div>
                    <Title level={3} className="!mb-1">Dashboard Overview</Title>
                    <Text type="secondary">Welcome back, {user?.name}. Here's what's happening with your account today.</Text>
                </div>
            </div>

            <Row gutter={[24, 24]} className="mb-8">
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm rounded-xl h-full border border-gray-100">
                        <Statistic title="Account Status" value="Active" prefix={<CheckCircleOutlined className="text-green-500 mr-2" />} valueStyle={{ color: '#3f8600', fontWeight: 'bold' }} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm rounded-xl h-full border border-gray-100">
                        <Statistic title="Security Level" value="High" prefix={<SecurityScanOutlined className="text-blue-500 mr-2" />} valueStyle={{ color: '#1677ff', fontWeight: 'bold' }} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm rounded-xl h-full border border-gray-100">
                        <Statistic title="Plan" value="Premium" valueStyle={{ color: '#722ed1', fontWeight: 'bold' }} />
                    </Card>
                </Col>
                <Col xs={24} sm={12} lg={6}>
                    <Card bordered={false} className="shadow-sm rounded-xl h-full border border-gray-100">
                         <Statistic title="Active Sessions" value={1} valueStyle={{ fontWeight: 'bold' }} />
                    </Card>
                </Col>
            </Row>

            <Card title={<span className="font-semibold text-lg">Profile Details</span>} className="shadow-sm rounded-xl border-gray-200 mb-6 font-sans">
                <div className="flex flex-col md:flex-row gap-8 items-start">
                    <div className="flex flex-col items-center justify-center p-4 bg-gray-50 rounded-2xl border border-gray-100 min-w-[200px]">
                        <Avatar src="/avatar.png" icon={<UserOutlined />} size={100} className="shadow-sm mb-4 border-2 border-white bg-blue-100 text-blue-500" />
                        <Title level={4} className="!mb-0 text-center">{user?.name}</Title>
                        <Badge status="success" text="Verified Identity" className="mt-2 text-gray-500 font-medium" />
                    </div>
                    <div className="flex-grow w-full">
                        <Descriptions bordered column={{ xxl: 2, xl: 2, lg: 2, md: 1, sm: 1, xs: 1 }} size="middle">
                            <Descriptions.Item label={<span className="font-medium text-gray-500">Full Name</span>}>{user?.name}</Descriptions.Item>
                            <Descriptions.Item label={<span className="font-medium text-gray-500">Email Address</span>}>{user?.email}</Descriptions.Item>
                            <Descriptions.Item label={<span className="font-medium text-gray-500">User ID</span>}><Typography.Text copyable code className="text-xs text-gray-600 font-mono">{user?._id}</Typography.Text></Descriptions.Item>
                            <Descriptions.Item label={<span className="font-medium text-gray-500">Role</span>}>Administrator</Descriptions.Item>
                        </Descriptions>
                    </div>
                </div>
            </Card>
        </div>
    );

    const renderSettings = () => (
        <div className="animate-fade-in transition-all duration-300 max-w-4xl mx-auto">
            <div className="mb-8 border-b border-gray-200 pb-4">
                <Title level={3} className="!mb-1">Account Settings</Title>
                <Text type="secondary">Manage your security preferences, update your password, or deactivate your account.</Text>
            </div>

            <Card title={<span className="font-semibold text-gray-800"><LockOutlined className="mr-2" /> Change Password</span>} bordered={false} className="shadow-sm rounded-xl mb-8 border border-gray-100">
                <Form form={form} layout="vertical" onFinish={onUpdatePassword} className="max-w-md">
                    <Form.Item name="currentPassword" label="Current Password" rules={[{ required: true, message: 'Please input your current password!' }]}>
                        <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Enter current password" size="large" />
                    </Form.Item>
                    <Form.Item name="newPassword" label="New Password" rules={[{ required: true, message: 'Please input your new password!' }, { min: 6, message: 'Must be at least 6 characters' }]}>
                        <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Enter new password" size="large" />
                    </Form.Item>
                    <Form.Item name="confirmPassword" label="Confirm New Password" dependencies={['newPassword']} rules={[
                        { required: true, message: 'Please confirm your new password!' },
                        ({ getFieldValue }) => ({
                            validator(_, value) {
                                if (!value || getFieldValue('newPassword') === value) return Promise.resolve();
                                return Promise.reject(new Error('The new passwords do not match!'));
                            },
                        }),
                    ]}>
                        <Input.Password prefix={<LockOutlined className="text-gray-400" />} placeholder="Confirm new password" size="large" />
                    </Form.Item>
                    <Form.Item className="mb-0 mt-6">
                        <Button type="primary" htmlType="submit" loading={isUpdatingPassword} size="large" className="w-full sm:w-auto px-8">Update Password</Button>
                    </Form.Item>
                </Form>
            </Card>

            <Card title={<span className="font-semibold text-red-600"><DeleteOutlined className="mr-2" /> Danger Zone</span>} bordered={false} className="shadow-sm rounded-xl border border-red-200 bg-red-50/30">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
                    <div className="max-w-xl">
                        <Title level={5} className="!mb-1 text-red-600">Deactivate Account</Title>
                        <Text className="text-gray-600 block">Once you delete your account, there is no going back. All of your data, including profile information and preferences, will be permanently removed.</Text>
                    </div>
                    <Popconfirm title="Delete Account" description="Are you absolutely sure you want to delete your account?" onConfirm={handleDeleteAccount} okText="Yes, Delete" cancelText="No" okButtonProps={{ danger: true }}>
                        <Button danger icon={<DeleteOutlined />} loading={isDeleting} size="large">Delete Account</Button>
                    </Popconfirm>
                </div>
            </Card>
        </div>
    );

    return (
        <Layout hasSider className="min-h-screen font-sans flex flex-row">
            <Sider breakpoint="lg" collapsedWidth="0" theme="light" className="border-r border-gray-200 shadow-sm z-30" width={260} style={{ height: '100vh', position: 'sticky', top: 0, left: 0 }}>
                <div className="h-16 flex items-center justify-center border-b border-gray-100 bg-white">
                    <Avatar src="/logo.png" shape="square" size="small" className="bg-transparent mr-2" />
                    <span className="text-lg font-bold text-gray-800 tracking-wide uppercase">Nexus Auth</span>
                </div>
                <div className="p-4">
                    <Text type="secondary" className="text-xs font-semibold uppercase tracking-wider mb-2 block px-4 mt-2">Main Menu</Text>
                    <Menu
                        mode="inline"
                        selectedKeys={[selectedMenu]}
                        onClick={(e) => setSelectedMenu(e.key)}
                        className="border-0 bg-transparent"
                        items={[
                            { key: 'overview', icon: <DashboardOutlined />, label: 'Dashboard Overview', className: '!rounded-lg !mb-2' },
                            { key: 'settings', icon: <SettingOutlined />, label: 'Account Settings', className: '!rounded-lg' },
                        ]}
                    />
                </div>
            </Sider>
            
            <Layout className="bg-[#f4f7f9] flex-1 flex flex-col min-w-0 h-screen overflow-hidden">
                <Header style={{ padding: '0 24px', background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', height: '64px', zIndex: 10, flexShrink: 0 }} className="shadow-sm border-b border-gray-200 w-full relative">
                    <div className="md:hidden flex flex-1 items-center h-full">
                        <span className="font-bold text-gray-800 tracking-wide uppercase">Nexus Auth</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <span className="text-gray-600 font-medium hidden sm:inline-block border-r border-gray-200 pr-5 tracking-tight">{user?.name}</span>
                        <Space size="middle">
                            <Avatar src="/avatar.png" icon={<UserOutlined />} className="bg-blue-100 text-blue-600 shadow-sm border border-gray-100" />
                            <Button type="text" danger icon={<LogoutOutlined />} onClick={handleLogout} className="md:ml-1 font-medium hidden sm:inline-flex">
                                Log Out
                            </Button>
                        </Space>
                    </div>
                </Header>
                
                <Content className="p-4 sm:p-6 lg:p-10 overflow-auto flex-1 h-full w-full">
                    <div className="max-w-[1400px] mx-auto">
                        {selectedMenu === 'overview' ? renderOverview() : renderSettings()}
                    </div>
                </Content>
            </Layout>
        </Layout>
    );
};

export default Dashboard;
