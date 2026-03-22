import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Form, Input, Button, Typography, message, Alert } from 'antd';
import { MailOutlined, SafetyCertificateOutlined } from '@ant-design/icons';
import api from '../services/api';
import AuthLayout from '../components/AuthLayout';

const { Text } = Typography;

const VerifyEmail = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const onFinish = async (values) => {
        setLoading(true);
        try {
            await api.post('/auth/verify-email', values);
            message.success('Email verified successfully! You can now log in.');
            navigate('/login');
        } catch (error) {
            message.error(error.response?.data?.message || 'Verification failed');
        } finally {
            setLoading(false);
        }
    };

    return (
        <AuthLayout 
            title="Verify Your Identity" 
            subtitle="We've sent a 6-digit confirmation code to your email. Please enter it below to activate your account."
        >
            <Alert message="For testing, use OTP: 123456" type="info" showIcon className="mb-8 rounded-lg" />
            <Form name="verify" layout="vertical" size="large" onFinish={onFinish} requiredMark={false} className="w-full">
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
                    name="otp"
                    label={<span className="font-semibold text-gray-700">Verification Code</span>}
                    rules={[{ required: true, message: 'Please input the OTP!' }]}
                    className="!mb-8"
                >
                    <Input.OTP length={6} className="w-full justify-between" size="large" />
                </Form.Item>

                <Form.Item className="mb-0">
                    <Button type="primary" htmlType="submit" className="w-full h-12 text-lg font-semibold rounded-lg shadow-sm" loading={loading} icon={<SafetyCertificateOutlined />}>
                        Verify Account
                    </Button>
                </Form.Item>
            </Form>
        </AuthLayout>
    );
};

export default VerifyEmail;
