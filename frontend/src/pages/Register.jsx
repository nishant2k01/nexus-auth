import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Form, Input, Button, Typography, message, Divider } from 'antd';
import { UserOutlined, MailOutlined, LockOutlined, UserAddOutlined } from '@ant-design/icons';
import AuthLayout from '../components/AuthLayout';

const { Text } = Typography;

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await register(values.name, values.email, values.password);
            message.success('Registration successful! Please check your email for the OTP.');
            navigate('/verify-email');
        } catch (error) {
            message.error(error.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout 
            title="Create an Account" 
            subtitle="Join thousands of users utilizing our sophisticated identity verification platform today."
        >
            <Form name="register" layout="vertical" size="large" onFinish={onFinish} requiredMark={false} className="w-full">
                <Form.Item
                    name="name"
                    label={<span className="font-semibold text-gray-700">Full Name</span>}
                    rules={[{ required: true, message: 'Please input your Full Name!' }]}
                >
                    <Input prefix={<UserOutlined className="text-gray-400 mr-1" />} placeholder="John Doe" className="py-2 px-3 text-base rounded-lg" />
                </Form.Item>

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
                    rules={[
                        { required: true, message: 'Please input your Password!' },
                        { min: 6, message: 'Password must be at least 6 characters!' }
                    ]}
                    className="!mb-8"
                >
                    <Input.Password prefix={<LockOutlined className="text-gray-400 mr-1" />} placeholder="Create a strong password" className="py-2 px-3 text-base rounded-lg" />
                </Form.Item>

                <Form.Item className="mb-6">
                    <Button type="primary" htmlType="submit" className="w-full h-12 text-lg font-semibold rounded-lg shadow-sm" loading={loading} icon={<UserAddOutlined />}>
                        Create Account
                    </Button>
                </Form.Item>

                <div className="text-center mt-6">
                    <Text className="text-gray-500 text-base">
                        Already have an account? <Link to="/login" className="text-blue-600 font-bold hover:underline transition-all ml-1">Sign in here</Link>
                    </Text>
                </div>
            </Form>
        </AuthLayout>
    );
};

export default Register;
