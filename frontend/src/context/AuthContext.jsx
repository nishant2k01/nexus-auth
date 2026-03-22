import React, { createContext, useState, useEffect } from 'react';
import api from '../services/api';

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        checkAuth();
    }, []);

    const checkAuth = async () => {
        try {
            const res = await api.get('/auth/profile');
            setUser(res.data);
        } catch (error) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    const register = async (name, email, password) => {
        const res = await api.post('/auth/register', { name, email, password });
        return res.data;
    };

    const login = async (email, password) => {
        const res = await api.post('/auth/login', { email, password });
        setUser({ _id: res.data._id, name: res.data.name, email: res.data.email, isVerified: true });
        return res.data;
    };

    const logout = async () => {
        await api.post('/auth/logout');
        setUser(null);
    };

    const updatePassword = async (currentPassword, newPassword) => {
        const res = await api.put('/auth/update-password', { currentPassword, newPassword });
        return res.data;
    };

    const deleteAccount = async () => {
        await api.delete('/auth/delete-account');
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, loading, register, login, logout, checkAuth, updatePassword, deleteAccount }}>
            {children}
        </AuthContext.Provider>
    );
};
