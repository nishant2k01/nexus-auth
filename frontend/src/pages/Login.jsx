import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Form, Input, Button, Typography, message, Divider } from 'antd';
import { MailOutlined, LockOutlined, LoginOutlined } from '@ant-design/icons';
import AuthLayout from '../components/AuthLayout';

const { Text } = Typography;

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await login(values.email, values.password);
            message.success('Logged in successfully');
            navigate('/dashboard');
        } catch (error) {
            message.error(error.response?.data?.message || 'Login failed');
            if (error.response?.data?.message === 'Please verify your email first') {
                navigate('/verify-email');
            }
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout 
            title="Welcome Back" 
            subtitle="Please sign in to your account to continue accessing your dashboard and settings."
        >
            <Form name="login" layout="vertical" size="large" onFinish={onFinish} requiredMark={false} className="w-full">
                <Form.Item
                    name="email"
                    label={<span className="font-semibold text-gray-700">Email Address</span>}
                    rules={[
                        { required: true, message: 'Please input your Email!' },
                        { type: 'email', message: 'Please enter a valid email!' }
                    ]}
                >
                    <Input prefix={<MailOutlined className="text-gray-400 mr-1" />} placeholder="name@company.com" className="py-2 px-3 text-base rounded-lg" />
                </Form.Item>

                <Form.Item
                    name="password"
                    label={<span className="font-semibold text-gray-700">Password</span>}
                    rules={[{ required: true, message: 'Please input your Password!' }]}
                    className="!mb-2"
                >
                    <Input.Password prefix={<LockOutlined className="text-gray-400 mr-1" />} placeholder="Enter your password" className="py-2 px-3 text-base rounded-lg" />
                </Form.Item>

                <div className="flex justify-between items-center mb-8">
                    <Text type="secondary" className="text-sm">Keep me logged in</Text>
                    <Link to="/forgot-password">
                        <Text className="text-blue-600 font-semibold hover:text-blue-700 hover:underline transition-all">Forgot password?</Text>
                    </Link>
                </div>

                <Form.Item className="mb-6">
                    <Button type="primary" htmlType="submit" className="w-full h-12 text-lg font-semibold rounded-lg shadow-sm" loading={loading} icon={<LoginOutlined />}>
                        Sign In
                    </Button>
                </Form.Item>

                <Divider className="text-gray-400 border-gray-200">or</Divider>

                <div className="text-center mt-6">
                    <Text className="text-gray-500 text-base">
                        Don't have an account? <Link to="/register" className="text-blue-600 font-bold hover:underline transition-all ml-1">Create an account</Link>
                    </Text>
                </div>
            </Form>
        </AuthLayout>
    );
};

export default Login;
