import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Form, Input, Button, Typography, message } from 'antd';
import { MailOutlined, KeyOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import api from '../services/api';
import AuthLayout from '../components/AuthLayout';

const { Text } = Typography;

const ForgotPassword = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await api.post('/auth/forgot-password', values);
            message.success('Password reset instructions sent! Check your email.');
            navigate('/reset-password', { state: { email: values.email } });
        } catch (error) {
            message.error(error.response?.data?.message || 'Failed to send OTP');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout 
            title="Forgot Password?" 
            subtitle="No worries, we'll send you reset instructions. Enter your email address associated with your account."
        >
            <Form name="forgot" layout="vertical" size="large" onFinish={onFinish} requiredMark={false} className="w-full">
                <Form.Item
                    name="email"
                    label={<span className="font-semibold text-gray-700">Email Address</span>}
                    rules={[
                        { required: true, message: 'Please input your Email!' },
                        { type: 'email', message: 'Please enter a valid email!' }
                    ]}
                    className="!mb-8"
                >
                    <Input prefix={<MailOutlined className="text-gray-400 mr-1" />} placeholder="name@company.com" className="py-2 px-3 text-base rounded-lg" />
                </Form.Item>

                <Form.Item className="mb-6">
                    <Button type="primary" htmlType="submit" className="w-full h-12 text-lg font-semibold rounded-lg shadow-sm" loading={loading} icon={<KeyOutlined />}>
                        Send Reset Link
                    </Button>
                </Form.Item>

                <div className="text-center mt-6">
                    <Link to="/login" className="flex items-center justify-center text-gray-500 hover:text-blue-600 transition-all font-medium">
                        <ArrowLeftOutlined className="mr-2" /> Back to Login
                    </Link>
                </div>
            </Form>
        </AuthLayout>
    );
};

export default ForgotPassword;
