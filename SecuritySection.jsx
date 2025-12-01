'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const SecuritySection = ({ onPasswordChange }) => {
  const [isChangingPassword, setIsChangingPassword] = useState(false);
  const [passwordData, setPasswordData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});
  const [showPasswords, setShowPasswords] = useState({
    current: false,
    new: false,
    confirm: false
  });

  const validatePassword = () => {
    const newErrors = {};
    
    if (!passwordData?.currentPassword) {
      newErrors.currentPassword = 'La contraseña actual es obligatoria';
    }
    
    if (!passwordData?.newPassword) {
      newErrors.newPassword = 'La nueva contraseña es obligatoria';
    } else if (passwordData?.newPassword?.length < 8) {
      newErrors.newPassword = 'La contraseña debe tener al menos 8 caracteres';
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/?.test(passwordData?.newPassword)) {
      newErrors.newPassword = 'La contraseña debe contener al menos una mayúscula, una minúscula y un número';
    }
    
    if (!passwordData?.confirmPassword) {
      newErrors.confirmPassword = 'Confirma la nueva contraseña';
    } else if (passwordData?.newPassword !== passwordData?.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e?.target;
    setPasswordData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validatePassword()) {
      onPasswordChange(passwordData);
      setPasswordData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: ''
      });
      setIsChangingPassword(false);
    }
  };

  const handleCancel = () => {
    setPasswordData({
      currentPassword: '',
      newPassword: '',
      confirmPassword: ''
    });
    setErrors({});
    setIsChangingPassword(false);
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords(prev => ({
      ...prev,
      [field]: !prev?.[field]
    }));
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-xl font-heading font-semibold text-foreground">
            Seguridad y Privacidad
          </h2>
          <p className="text-sm text-muted-foreground mt-1">
            Gestiona tu contraseña y configuración de privacidad
          </p>
        </div>
      </div>
      {/* Security Overview */}
      {!isChangingPassword && (
        <div className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="LockClosedIcon" size={20} className="text-primary" />
              <div>
                <p className="font-medium text-foreground">Contraseña</p>
                <p className="text-sm text-muted-foreground">
                  Última actualización: hace 3 meses
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsChangingPassword(true)}
              className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 transition-colors duration-200"
            >
              <Icon name="KeyIcon" size={16} className="mr-2" />
              Cambiar
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="ShieldCheckIcon" size={20} className="text-success" />
              <div>
                <p className="font-medium text-foreground">Autenticación de Dos Factores</p>
                <p className="text-sm text-muted-foreground">
                  Protección adicional para tu cuenta
                </p>
              </div>
            </div>
            <button className="inline-flex items-center px-4 py-2 bg-secondary text-secondary-foreground rounded-button hover:bg-secondary/90 transition-colors duration-200">
              Configurar
            </button>
          </div>

          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div className="flex items-center space-x-3">
              <Icon name="EyeIcon" size={20} className="text-accent" />
              <div>
                <p className="font-medium text-foreground">Privacidad del Perfil</p>
                <p className="text-sm text-muted-foreground">
                  Controla quién puede ver tu información
                </p>
              </div>
            </div>
            <button className="inline-flex items-center px-4 py-2 bg-secondary text-secondary-foreground rounded-button hover:bg-secondary/90 transition-colors duration-200">
              Configurar
            </button>
          </div>
        </div>
      )}
      {/* Password Change Form */}
      {isChangingPassword && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Current Password */}
          <div>
            <label htmlFor="currentPassword" className="block text-sm font-medium text-foreground mb-2">
              Contraseña Actual *
            </label>
            <div className="relative">
              <input
                type={showPasswords?.current ? 'text' : 'password'}
                id="currentPassword"
                name="currentPassword"
                value={passwordData?.currentPassword}
                onChange={handleChange}
                className={`w-full px-3 py-2 pr-10 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                  errors?.currentPassword ? 'border-error' : 'border-border'
                }`}
                placeholder="Ingrese su contraseña actual"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('current')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <Icon 
                  name={showPasswords?.current ? 'EyeSlashIcon' : 'EyeIcon'} 
                  size={16} 
                  className="text-muted-foreground hover:text-foreground"
                />
              </button>
            </div>
            {errors?.currentPassword && (
              <p className="mt-1 text-sm text-error">{errors?.currentPassword}</p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label htmlFor="newPassword" className="block text-sm font-medium text-foreground mb-2">
              Nueva Contraseña *
            </label>
            <div className="relative">
              <input
                type={showPasswords?.new ? 'text' : 'password'}
                id="newPassword"
                name="newPassword"
                value={passwordData?.newPassword}
                onChange={handleChange}
                className={`w-full px-3 py-2 pr-10 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                  errors?.newPassword ? 'border-error' : 'border-border'
                }`}
                placeholder="Ingrese su nueva contraseña"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('new')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <Icon 
                  name={showPasswords?.new ? 'EyeSlashIcon' : 'EyeIcon'} 
                  size={16} 
                  className="text-muted-foreground hover:text-foreground"
                />
              </button>
            </div>
            {errors?.newPassword && (
              <p className="mt-1 text-sm text-error">{errors?.newPassword}</p>
            )}
            <div className="mt-2 text-xs text-muted-foreground">
              <p>La contraseña debe contener:</p>
              <ul className="list-disc list-inside mt-1 space-y-1">
                <li>Al menos 8 caracteres</li>
                <li>Una letra mayúscula</li>
                <li>Una letra minúscula</li>
                <li>Un número</li>
              </ul>
            </div>
          </div>

          {/* Confirm Password */}
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
              Confirmar Nueva Contraseña *
            </label>
            <div className="relative">
              <input
                type={showPasswords?.confirm ? 'text' : 'password'}
                id="confirmPassword"
                name="confirmPassword"
                value={passwordData?.confirmPassword}
                onChange={handleChange}
                className={`w-full px-3 py-2 pr-10 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                  errors?.confirmPassword ? 'border-error' : 'border-border'
                }`}
                placeholder="Confirme su nueva contraseña"
              />
              <button
                type="button"
                onClick={() => togglePasswordVisibility('confirm')}
                className="absolute inset-y-0 right-0 pr-3 flex items-center"
              >
                <Icon 
                  name={showPasswords?.confirm ? 'EyeSlashIcon' : 'EyeIcon'} 
                  size={16} 
                  className="text-muted-foreground hover:text-foreground"
                />
              </button>
            </div>
            {errors?.confirmPassword && (
              <p className="mt-1 text-sm text-error">{errors?.confirmPassword}</p>
            )}
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <button
              type="submit"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 transition-colors duration-200"
            >
              <Icon name="CheckIcon" size={16} className="mr-2" />
              Cambiar Contraseña
            </button>
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-2 bg-secondary text-secondary-foreground rounded-button hover:bg-secondary/90 transition-colors duration-200"
            >
              <Icon name="XMarkIcon" size={16} className="mr-2" />
              Cancelar
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

SecuritySection.propTypes = {
  onPasswordChange: PropTypes?.func?.isRequired
};

export default SecuritySection;