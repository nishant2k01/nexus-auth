import React, { useState } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { Form, Input, Button, Typography, message } from 'antd';
import { LockOutlined, UnlockOutlined, ArrowLeftOutlined } from '@ant-design/icons';
import api from '../services/api';
import AuthLayout from '../components/AuthLayout';

const { Text } = Typography;

const ResetPassword = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    
    const email = location.state?.email || '';

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await api.post('/auth/reset-password', { email: email || values.manualEmail, otp: values.otp, newPassword: values.newPassword });
            message.success('Password reset successfully! You can now log in.');
            navigate('/login');
        } catch (error) {
            message.error(error.response?.data?.message || 'Password reset failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout 
            title="Set New Password" 
            subtitle={`Your new password must be different to previously used passwords. ${email ? `Enter the 6-digit OTP sent to ${email}.` : ''}`}
        >
            <Form name="reset" layout="vertical" size="large" onFinish={onFinish} requiredMark={false} className="w-full">
                {!email && (
                    <Form.Item
                        name="manualEmail"
                        label={<span className="font-semibold text-gray-700">Email Address</span>}
                        rules={[{ required: true, message: 'Please input your Email!' }, { type: 'email' }]}
                    >
                        <Input placeholder="Enter your email" className="py-2 px-3 text-base rounded-lg" />
                    </Form.Item>
                )}

                <Form.Item
                    name="otp"
                    label={<span className="font-semibold text-gray-700">6-Digit Reset Code</span>}
                    rules={[{ required: true, message: 'Please input the OTP!' }]}
                >
                    <Input.OTP length={6} className="w-full justify-between" size="large" />
                </Form.Item>

                <Form.Item
                    name="newPassword"
                    label={<span className="font-semibold text-gray-700">New Password</span>}
                    rules={[
                        { required: true, message: 'Please input your New Password!' },
                        { min: 6, message: 'Password must be at least 6 characters!' }
                    ]}
                    className="!mb-8"
                    help={<span className="text-gray-400 text-sm mt-1">Must be at least 6 characters long.</span>}
                >
                    <Input.Password prefix={<LockOutlined className="text-gray-400 mr-1" />} placeholder="Enter new password" className="py-2 px-3 text-base rounded-lg" />
                </Form.Item>

                <Form.Item className="mb-6">
                    <Button type="primary" htmlType="submit" className="w-full h-12 text-lg font-semibold rounded-lg shadow-sm" loading={loading} icon={<UnlockOutlined />}>
                        Reset Password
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

export default ResetPassword;
