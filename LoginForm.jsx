'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const LoginForm = ({ onLogin }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    userRole: 'patient',
    rememberMe: false
  });
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

  // Mock credentials for different user types
  const mockCredentials = {
    patient: { email: 'paciente@healthconnect.es', password: 'Paciente123!' },
    professional: { email: 'doctor@healthconnect.es', password: 'Doctor123!' },
    admin: { email: 'admin@healthconnect.es', password: 'Admin123!' }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.email?.trim()) {
      newErrors.email = 'El correo electrónico es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Formato de correo electrónico inválido';
    }
    
    if (!formData?.password?.trim()) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) return;
    
    setIsLoading(true);
    
    try {
      // Simulate API call delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const expectedCredentials = mockCredentials?.[formData?.userRole];
      
      if (formData?.email === expectedCredentials?.email && formData?.password === expectedCredentials?.password) {
        // Successful login
        if (onLogin) {
          onLogin(formData?.userRole, formData?.email);
        }
        
        // Redirect based on user role
        switch (formData?.userRole) {
          case 'patient': router?.push('/user-main-dashboard');
            break;
          case 'professional': router?.push('/professional-dashboard');
            break;
          case 'admin': router?.push('/admin-control-panel');
            break;
          default:
            router?.push('/user-main-dashboard');
        }
      } else {
        setErrors({
          general: `Credenciales incorrectas. Use: ${expectedCredentials?.email} / ${expectedCredentials?.password}`
        });
      }
    } catch (error) {
      setErrors({
        general: 'Error de conexión. Por favor, inténtelo de nuevo.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  const getRoleDisplayName = (role) => {
    switch (role) {
      case 'patient': return 'Paciente';
      case 'professional': return 'Profesional de la Salud';
      case 'admin': return 'Administrador';
      default: return 'Paciente';
    }
  };

  const getRegistrationLink = () => {
    switch (formData?.userRole) {
      case 'patient':
        return '/user-registration';
      case 'professional':
        return '/professional-login';
      case 'admin':
        return '/administrator-login';
      default:
        return '/user-registration';
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Role Selection */}
        <div>
          <label htmlFor="userRole" className="block text-sm font-medium text-foreground mb-2">
            Tipo de Usuario
          </label>
          <select
            id="userRole"
            name="userRole"
            value={formData?.userRole}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200"
          >
            <option value="patient">Paciente</option>
            <option value="professional">Profesional de la Salud</option>
            <option value="admin">Administrador</option>
          </select>
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Correo Electrónico
          </label>
          <div className="relative">
            <input
              type="email"
              id="email"
              name="email"
              value={formData?.email}
              onChange={handleInputChange}
              placeholder="ejemplo@healthconnect.es"
              className={`w-full px-4 py-3 pl-12 border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 ${
                errors?.email ? 'border-error' : 'border-border'
              }`}
            />
            <Icon 
              name="EnvelopeIcon" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
          </div>
          {errors?.email && (
            <p className="mt-1 text-sm text-error">{errors?.email}</p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
            Contraseña
          </label>
          <div className="relative">
            <input
              type={showPassword ? 'text' : 'password'}
              id="password"
              name="password"
              value={formData?.password}
              onChange={handleInputChange}
              placeholder="Ingrese su contraseña"
              className={`w-full px-4 py-3 pl-12 pr-12 border rounded-lg bg-input text-foreground focus:ring-2 focus:ring-primary focus:border-transparent transition-colors duration-200 ${
                errors?.password ? 'border-error' : 'border-border'
              }`}
            />
            <Icon 
              name="LockClosedIcon" 
              size={20} 
              className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground" 
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <Icon name={showPassword ? 'EyeSlashIcon' : 'EyeIcon'} size={20} />
            </button>
          </div>
          {errors?.password && (
            <p className="mt-1 text-sm text-error">{errors?.password}</p>
          )}
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between">
          <label className="flex items-center">
            <input
              type="checkbox"
              name="rememberMe"
              checked={formData?.rememberMe}
              onChange={handleInputChange}
              className="w-4 h-4 text-primary bg-input border-border rounded focus:ring-primary focus:ring-2"
            />
            <span className="ml-2 text-sm text-foreground">Recordar sesión</span>
          </label>
          <Link 
            href="/forgot-password" 
            className="text-sm text-primary hover:text-primary/80 transition-colors duration-200"
          >
            ¿Olvidé mi contraseña?
          </Link>
        </div>

        {/* General Error */}
        {errors?.general && (
          <div className="p-4 bg-error/10 border border-error/20 rounded-lg">
            <p className="text-sm text-error">{errors?.general}</p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 focus:ring-2 focus:ring-primary focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200 flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <Icon name="ArrowPathIcon" size={20} className="animate-spin mr-2" />
              Iniciando sesión...
            </>
          ) : (
            <>
              <Icon name="ArrowRightOnRectangleIcon" size={20} className="mr-2" />
              Iniciar Sesión como {getRoleDisplayName(formData?.userRole)}
            </>
          )}
        </button>

        {/* Registration Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            ¿No tienes una cuenta?{' '}
            <Link 
              href={getRegistrationLink()} 
              className="text-primary hover:text-primary/80 font-medium transition-colors duration-200"
            >
              Regístrate aquí
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

LoginForm.propTypes = {
  onLogin: PropTypes?.func
};

export default LoginForm;