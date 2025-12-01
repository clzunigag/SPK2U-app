'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import PropTypes from 'prop-types';

const RegistrationForm = ({ healthInterests, onSubmit }) => {
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    gender: '',
    email: '',
    password: '',
    confirmPassword: '',
    interests: []
  });

  const [errors, setErrors] = useState({});
  const [showInterests, setShowInterests] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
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

  const handleInterestChange = (interestId) => {
    setFormData(prev => ({
      ...prev,
      interests: prev?.interests?.includes(interestId)
        ? prev?.interests?.filter(id => id !== interestId)
        : [...prev?.interests, interestId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    }

    if (!formData?.age || formData?.age < 18 || formData?.age > 120) {
      newErrors.age = 'La edad debe estar entre 18 y 120 años';
    }

    if (!formData?.gender) {
      newErrors.gender = 'Seleccione su género';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Formato de email inválido';
    }

    if (!formData?.password) {
      newErrors.password = 'La contraseña es obligatoria';
    } else if (formData?.password?.length < 6) {
      newErrors.password = 'La contraseña debe tener al menos 6 caracteres';
    }

    if (formData?.password !== formData?.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    const validationErrors = validateForm();

    if (Object.keys(validationErrors)?.length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      await onSubmit(formData);
    } catch (error) {
      setErrors({ submit: 'Error al crear la cuenta. Inténtelo de nuevo.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Name Field */}
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
            Nombre Completo *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData?.name}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
              errors?.name ? 'border-error' : 'border-border'
            }`}
            placeholder="Ingrese su nombre completo"
          />
          {errors?.name && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.name}
            </p>
          )}
        </div>

        {/* Age Field */}
        <div>
          <label htmlFor="age" className="block text-sm font-medium text-foreground mb-2">
            Edad *
          </label>
          <input
            type="number"
            id="age"
            name="age"
            value={formData?.age}
            onChange={handleInputChange}
            min="18"
            max="120"
            className={`w-full px-4 py-3 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
              errors?.age ? 'border-error' : 'border-border'
            }`}
            placeholder="Ingrese su edad"
          />
          {errors?.age && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.age}
            </p>
          )}
        </div>

        {/* Gender Field */}
        <div>
          <label htmlFor="gender" className="block text-sm font-medium text-foreground mb-2">
            Género *
          </label>
          <select
            id="gender"
            name="gender"
            value={formData?.gender}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
              errors?.gender ? 'border-error' : 'border-border'
            }`}
          >
            <option value="">Seleccione su género</option>
            <option value="masculino">Masculino</option>
            <option value="femenino">Femenino</option>
            <option value="otro">Otro</option>
            <option value="prefiero-no-decir">Prefiero no decir</option>
          </select>
          {errors?.gender && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.gender}
            </p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
            Correo Electrónico *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData?.email}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
              errors?.email ? 'border-error' : 'border-border'
            }`}
            placeholder="ejemplo@correo.com"
          />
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
            Contraseña *
          </label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData?.password}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
              errors?.password ? 'border-error' : 'border-border'
            }`}
            placeholder="Mínimo 6 caracteres"
          />
          {errors?.password && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.password}
            </p>
          )}
        </div>

        {/* Confirm Password Field */}
        <div>
          <label htmlFor="confirmPassword" className="block text-sm font-medium text-foreground mb-2">
            Confirmar Contraseña *
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            value={formData?.confirmPassword}
            onChange={handleInputChange}
            className={`w-full px-4 py-3 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-colors ${
              errors?.confirmPassword ? 'border-error' : 'border-border'
            }`}
            placeholder="Repita su contraseña"
          />
          {errors?.confirmPassword && (
            <p className="mt-1 text-sm text-error flex items-center">
              <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
              {errors?.confirmPassword}
            </p>
          )}
        </div>

        {/* Health Interests Section */}
        <div>
          <button
            type="button"
            onClick={() => setShowInterests(!showInterests)}
            className="flex items-center justify-between w-full p-4 bg-muted rounded-button text-foreground hover:bg-muted/80 transition-colors"
          >
            <span className="font-medium">Intereses de Salud (Opcional)</span>
            <Icon 
              name={showInterests ? "ChevronUpIcon" : "ChevronDownIcon"} 
              size={20} 
            />
          </button>
          
          {showInterests && (
            <div className="mt-4 p-4 border border-border rounded-button bg-card">
              <p className="text-sm text-muted-foreground mb-4">
                Seleccione sus áreas de interés para personalizar su experiencia
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {healthInterests?.map((interest) => (
                  <label
                    key={interest?.id}
                    className="flex items-center space-x-3 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={formData?.interests?.includes(interest?.id)}
                      onChange={() => handleInterestChange(interest?.id)}
                      className="w-4 h-4 text-primary border-border rounded focus:ring-ring"
                    />
                    <span className="text-sm text-foreground">{interest?.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-primary text-primary-foreground py-3 px-4 rounded-button font-medium hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-ring disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isSubmitting ? (
            <div className="flex items-center justify-center">
              <Icon name="ArrowPathIcon" size={20} className="animate-spin mr-2" />
              Creando cuenta...
            </div>
          ) : (
            'Crear Cuenta'
          )}
        </button>

        {errors?.submit && (
          <p className="text-sm text-error text-center flex items-center justify-center">
            <Icon name="ExclamationCircleIcon" size={16} className="mr-1" />
            {errors?.submit}
          </p>
        )}

        {/* Login Link */}
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            ¿Ya tienes cuenta?{' '}
            <Link 
              href="/user-login" 
              className="text-primary hover:text-primary/80 font-medium transition-colors"
            >
              Iniciar Sesión
            </Link>
          </p>
        </div>
      </form>
    </div>
  );
};

RegistrationForm.propTypes = {
  healthInterests: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      name: PropTypes?.string?.isRequired
    })
  )?.isRequired,
  onSubmit: PropTypes?.func?.isRequired
};

export default RegistrationForm;