'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import PropTypes from 'prop-types';

const AdminLoginForm = ({ onSubmit }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberDevice: false,
    twoFactorCode: ''
  });
  const [showTwoFactor, setShowTwoFactor] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Mock admin credentials
  const mockAdminCredentials = {
    email: 'admin@healthconnect.es',
    password: 'Admin2024!',
    twoFactorCode: '123456'
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    setIsLoading(true);
    setError('');

    try {
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (formData?.email !== mockAdminCredentials?.email || 
          formData?.password !== mockAdminCredentials?.password) {
        throw new Error('Credenciales de administrador inválidas. Verifique su email y contraseña.');
      }

      if (!showTwoFactor) {
        setShowTwoFactor(true);
        setIsLoading(false);
        return;
      }

      if (formData?.twoFactorCode !== mockAdminCredentials?.twoFactorCode) {
        throw new Error('Código de autenticación de dos factores incorrecto.');
      }

      // Successful login
      if (onSubmit) {
        onSubmit(formData);
      }
      
      // Redirect to admin control panel
      router?.push('/admin-control-panel');
      
    } catch (err) {
      setError(err?.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {!showTwoFactor ? (
          <>
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                Email Administrativo
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Icon name="EnvelopeIcon" size={20} className="text-muted-foreground" />
                </div>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData?.email}
                  onChange={handleInputChange}
                  required
                  className="block w-full pl-10 pr-3 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                  placeholder="admin@healthconnect.es"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
                Contraseña Administrativa
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <Icon name="LockClosedIcon" size={20} className="text-muted-foreground" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  id="password"
                  name="password"
                  value={formData?.password}
                  onChange={handleInputChange}
                  required
                  className="block w-full pl-10 pr-12 py-3 border border-border rounded-lg bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                  placeholder="Ingrese su contraseña"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                >
                  <Icon 
                    name={showPassword ? "EyeSlashIcon" : "EyeIcon"} 
                    size={20} 
                    className="text-muted-foreground hover:text-foreground transition-colors duration-200" 
                  />
                </button>
              </div>
            </div>

            {/* Remember Device */}
            <div className="flex items-center">
              <input
                id="rememberDevice"
                name="rememberDevice"
                type="checkbox"
                checked={formData?.rememberDevice}
                onChange={handleInputChange}
                className="h-4 w-4 text-primary focus:ring-ring border-border rounded"
              />
              <label htmlFor="rememberDevice" className="ml-2 block text-sm text-foreground">
                Recordar en este dispositivo
              </label>
            </div>
          </>
        ) : (
          /* Two-Factor Authentication */
          (<div>
            <div className="text-center mb-6">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <Icon name="ShieldCheckIcon" size={32} className="text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                Autenticación de Dos Factores
              </h3>
              <p className="text-sm text-muted-foreground">
                Ingrese el código de 6 dígitos de su aplicación de autenticación
              </p>
            </div>
            <div>
              <label htmlFor="twoFactorCode" className="block text-sm font-medium text-foreground mb-2">
                Código de Verificación
              </label>
              <input
                type="text"
                id="twoFactorCode"
                name="twoFactorCode"
                value={formData?.twoFactorCode}
                onChange={handleInputChange}
                required
                maxLength="6"
                className="block w-full px-3 py-3 border border-border rounded-lg bg-input text-foreground text-center text-lg font-mono tracking-widest placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                placeholder="123456"
              />
            </div>
            <button
              type="button"
              onClick={() => setShowTwoFactor(false)}
              className="mt-4 text-sm text-primary hover:text-primary/80 transition-colors duration-200"
            >
              ← Volver al inicio de sesión
            </button>
          </div>)
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-error/10 border border-error/20 rounded-lg p-4">
            <div className="flex items-center">
              <Icon name="ExclamationTriangleIcon" size={20} className="text-error mr-2" />
              <p className="text-sm text-error">{error}</p>
            </div>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center px-4 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
              Verificando...
            </>
          ) : showTwoFactor ? (
            'Verificar y Acceder'
          ) : (
            'Acceso Administrativo'
          )}
        </button>

        {/* Password Recovery */}
        {!showTwoFactor && (
          <div className="text-center">
            <Link
              href="/admin-password-recovery"
              className="text-sm text-primary hover:text-primary/80 transition-colors duration-200"
            >
              ¿Olvidó su contraseña administrativa?
            </Link>
          </div>
        )}
      </form>
    </div>
  );
};

AdminLoginForm.propTypes = {
  onSubmit: PropTypes?.func
};

export default AdminLoginForm;