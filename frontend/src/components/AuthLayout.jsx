import React from 'react';
import { Typography } from 'antd';

const { Title, Text } = Typography;

const AuthLayout = ({ children, title, subtitle }) => {
    return (
        <div className="flex min-h-screen bg-white font-sans">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-16 md:px-24 xl:px-32 relative">
                <div className="absolute top-8 left-8 sm:left-12 flex items-center gap-2">
                    <img src="/logo.png" alt="Logo" className="h-8 object-contain" />
                    <span className="font-bold text-xl tracking-tight text-gray-800 uppercase">Nexus Auth</span>
                </div>
                
                <div className="max-w-md w-full mx-auto mt-16 lg:mt-0">
                    <div className="mb-10 text-left">
                        <Title level={2} className="!mb-2 font-bold !text-4xl tracking-tight text-gray-900">{title}</Title>
                        <Text className="text-gray-500 text-lg leading-relaxed">{subtitle}</Text>
                    </div>
                    {children}
                </div>
                
                <div className="absolute bottom-6 left-8 sm:left-12 text-sm text-gray-400 font-medium">
                    &copy; {new Date().getFullYear()} Nexus Auth. All rights reserved.
                </div>
            </div>

            {/* Right Side - Image */}
            <div className="hidden lg:flex w-1/2 bg-blue-900 relative items-center justify-center overflow-hidden">
                <img src="/banner.png" alt="Auth Background" className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" onError={(e) => { e.target.style.display = 'none'; }} />
                <div className="absolute inset-0 bg-gradient-to-br from-blue-900/60 via-indigo-900/70 to-slate-900/90"></div>
                
                <div className="relative z-10 text-center p-12 max-w-xl">
                    <Title level={1} className="!text-white !font-bold !text-5xl tracking-tight !mb-6 leading-tight">
                        Secure Authentication Infrastructure
                    </Title>
                    <Text className="text-blue-100 text-xl leading-relaxed block">
                        A fully-featured platform utilizing enterprise-grade security patterns, JWT session management, and encrypted identity verification.
                    </Text>
                    
                    <div className="mt-12 flex items-center justify-center gap-4">
                        <div className="px-6 py-2.5 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white font-semibold flex items-center gap-2 shadow-lg">
                            <span className="relative flex h-3 w-3">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                            </span>
                            All Systems Operational
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
