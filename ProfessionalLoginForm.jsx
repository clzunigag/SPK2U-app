'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import PropTypes from 'prop-types';

const ProfessionalLoginForm = ({ onSubmit }) => {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    keepSession: false
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const mockCredentials = {
    email: 'dr.martinez@healthconnect.es',
    password: 'MedicoSeguro2025'
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.email?.trim()) {
      newErrors.email = 'El email profesional es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Formato de email inválido';
    }

    if (!formData?.password?.trim()) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));

    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);

    try {
      await new Promise(resolve => setTimeout(resolve, 1500));

      if (formData?.email === mockCredentials?.email && formData?.password === mockCredentials?.password) {
        if (formData?.keepSession) {
          localStorage.setItem('professionalSession', JSON.stringify({
            email: formData?.email,
            loginTime: new Date()?.toISOString(),
            keepSession: true
          }));
        }
        
        onSubmit?.(formData);
        router?.push('/professional-dashboard');
      } else {
        setErrors({
          submit: `Credenciales incorrectas. Use: ${mockCredentials?.email} / ${mockCredentials?.password}`
        });
      }
    } catch (error) {
      setErrors({
        submit: 'Error de conexión. Intente nuevamente.'
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Email Profesional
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
              className={`
                w-full pl-10 pr-4 py-3 border rounded-lg bg-input text-foreground placeholder-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                transition-colors duration-200
                ${errors?.email ? 'border-error' : 'border-border'}
              `}
              placeholder="doctor@ejemplo.com"
              disabled={isLoading}
            />
          </div>
          {errors?.email && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.email}
            </p>
          )}
        </div>

        {/* Password Field */}
        <div>
          <label htmlFor="password" className="block text-sm font-medium text-foreground mb-2">
            Contraseña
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
              className={`
                w-full pl-10 pr-12 py-3 border rounded-lg bg-input text-foreground placeholder-muted-foreground
                focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent
                transition-colors duration-200
                ${errors?.password ? 'border-error' : 'border-border'}
              `}
              placeholder="••••••••"
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-muted-foreground hover:text-foreground transition-colors duration-200"
              disabled={isLoading}
            >
              <Icon name={showPassword ? "EyeSlashIcon" : "EyeIcon"} size={20} />
            </button>
          </div>
          {errors?.password && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.password}
            </p>
          )}
        </div>

        {/* Keep Session Checkbox */}
        <div className="flex items-center">
          <input
            type="checkbox"
            id="keepSession"
            name="keepSession"
            checked={formData?.keepSession}
            onChange={handleInputChange}
            className="h-4 w-4 text-primary focus:ring-primary border-border rounded"
            disabled={isLoading}
          />
          <label htmlFor="keepSession" className="ml-2 block text-sm text-foreground">
            Mantener sesión profesional
          </label>
        </div>

        {/* Submit Error */}
        {errors?.submit && (
          <div className="p-3 bg-error/10 border border-error/20 rounded-lg">
            <p className="text-sm text-error flex items-center">
              <Icon name="ExclamationTriangleIcon" size={16} className="mr-2" />
              {errors?.submit}
            </p>
          </div>
        )}

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-lg font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
        >
          {isLoading ? (
            <>
              <Icon name="ArrowPathIcon" size={20} className="animate-spin mr-2" />
              Verificando Credenciales...
            </>
          ) : (
            <>
              <Icon name="ShieldCheckIcon" size={20} className="mr-2" />
              Acceso Profesional
            </>
          )}
        </button>

        {/* Password Recovery */}
        <div className="text-center">
          <Link
            href="/professional-password-recovery"
            className="text-sm text-primary hover:text-primary/80 transition-colors duration-200"
          >
            ¿Olvidó su contraseña profesional?
          </Link>
        </div>

        {/* Alternative Access */}
        <div className="text-center pt-4 border-t border-border">
          <p className="text-sm text-muted-foreground mb-2">
            ¿No es un profesional médico?
          </p>
          <div className="space-y-2">
            <Link
              href="/user-login"
              className="block text-sm text-primary hover:text-primary/80 transition-colors duration-200"
            >
              Acceso para Pacientes
            </Link>
            <Link
              href="/administrator-login"
              className="block text-sm text-secondary hover:text-secondary/80 transition-colors duration-200"
            >
              Acceso Administrativo
            </Link>
          </div>
        </div>
      </form>
    </div>
  );
};

ProfessionalLoginForm.propTypes = {
  onSubmit: PropTypes?.func
};

export default ProfessionalLoginForm;