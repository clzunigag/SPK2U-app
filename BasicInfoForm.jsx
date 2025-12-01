'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const BasicInfoForm = ({ user, onSave }) => {
  const [formData, setFormData] = useState({
    name: user?.name,
    email: user?.email,
    phone: user?.phone,
    birthDate: user?.birthDate,
    gender: user?.gender,
    address: user?.address,
    emergencyContact: user?.emergencyContact
  });

  const [errors, setErrors] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData?.name?.trim()) {
      newErrors.name = 'El nombre es obligatorio';
    }
    
    if (!formData?.email?.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!/\S+@\S+\.\S+/?.test(formData?.email)) {
      newErrors.email = 'El email no es válido';
    }
    
    if (!formData?.phone?.trim()) {
      newErrors.phone = 'El teléfono es obligatorio';
    }
    
    if (!formData?.birthDate) {
      newErrors.birthDate = 'La fecha de nacimiento es obligatoria';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleChange = (e) => {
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

  const handleSubmit = (e) => {
    e?.preventDefault();
    if (validateForm()) {
      onSave(formData);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name,
      email: user?.email,
      phone: user?.phone,
      birthDate: user?.birthDate,
      gender: user?.gender,
      address: user?.address,
      emergencyContact: user?.emergencyContact
    });
    setErrors({});
    setIsEditing(false);
  };

  return (
    <div className="bg-card rounded-lg border border-border p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-heading font-semibold text-foreground">
          Información Personal
        </h2>
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="inline-flex items-center px-4 py-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 transition-colors duration-200"
          >
            <Icon name="PencilIcon" size={16} className="mr-2" />
            Editar
          </button>
        )}
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Nombre Completo *
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData?.name}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full px-3 py-2 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                errors?.name ? 'border-error' : 'border-border'
              } ${!isEditing ? 'bg-muted cursor-not-allowed' : ''}`}
              placeholder="Ingrese su nombre completo"
            />
            {errors?.name && (
              <p className="mt-1 text-sm text-error">{errors?.name}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Correo Electrónico *
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData?.email}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full px-3 py-2 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                errors?.email ? 'border-error' : 'border-border'
              } ${!isEditing ? 'bg-muted cursor-not-allowed' : ''}`}
              placeholder="correo@ejemplo.com"
            />
            {errors?.email && (
              <p className="mt-1 text-sm text-error">{errors?.email}</p>
            )}
          </div>

          {/* Phone */}
          <div>
            <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
              Teléfono *
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData?.phone}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full px-3 py-2 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                errors?.phone ? 'border-error' : 'border-border'
              } ${!isEditing ? 'bg-muted cursor-not-allowed' : ''}`}
              placeholder="+34 600 000 000"
            />
            {errors?.phone && (
              <p className="mt-1 text-sm text-error">{errors?.phone}</p>
            )}
          </div>

          {/* Birth Date */}
          <div>
            <label htmlFor="birthDate" className="block text-sm font-medium text-foreground mb-2">
              Fecha de Nacimiento *
            </label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              value={formData?.birthDate}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full px-3 py-2 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                errors?.birthDate ? 'border-error' : 'border-border'
              } ${!isEditing ? 'bg-muted cursor-not-allowed' : ''}`}
            />
            {errors?.birthDate && (
              <p className="mt-1 text-sm text-error">{errors?.birthDate}</p>
            )}
          </div>

          {/* Gender */}
          <div>
            <label htmlFor="gender" className="block text-sm font-medium text-foreground mb-2">
              Género
            </label>
            <select
              id="gender"
              name="gender"
              value={formData?.gender}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full px-3 py-2 border rounded-button bg-input text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                !isEditing ? 'bg-muted cursor-not-allowed' : ''
              }`}
            >
              <option value="">Seleccionar género</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
              <option value="Prefiero no decir">Prefiero no decir</option>
            </select>
          </div>

          {/* Emergency Contact */}
          <div>
            <label htmlFor="emergencyContact" className="block text-sm font-medium text-foreground mb-2">
              Contacto de Emergencia
            </label>
            <input
              type="text"
              id="emergencyContact"
              name="emergencyContact"
              value={formData?.emergencyContact}
              onChange={handleChange}
              disabled={!isEditing}
              className={`w-full px-3 py-2 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 ${
                !isEditing ? 'bg-muted cursor-not-allowed' : ''
              }`}
              placeholder="Nombre y teléfono del contacto"
            />
          </div>
        </div>

        {/* Address */}
        <div>
          <label htmlFor="address" className="block text-sm font-medium text-foreground mb-2">
            Dirección
          </label>
          <textarea
            id="address"
            name="address"
            value={formData?.address}
            onChange={handleChange}
            disabled={!isEditing}
            rows={3}
            className={`w-full px-3 py-2 border rounded-button bg-input text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 resize-none ${
              !isEditing ? 'bg-muted cursor-not-allowed' : ''
            }`}
            placeholder="Ingrese su dirección completa"
          />
        </div>

        {/* Action Buttons */}
        {isEditing && (
          <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-border">
            <button
              type="submit"
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-6 py-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 transition-colors duration-200"
            >
              <Icon name="CheckIcon" size={16} className="mr-2" />
              Guardar Cambios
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
        )}
      </form>
    </div>
  );
};

BasicInfoForm.propTypes = {
  user: PropTypes?.shape({
    name: PropTypes?.string?.isRequired,
    email: PropTypes?.string?.isRequired,
    phone: PropTypes?.string?.isRequired,
    birthDate: PropTypes?.string?.isRequired,
    gender: PropTypes?.string?.isRequired,
    address: PropTypes?.string?.isRequired,
    emergencyContact: PropTypes?.string?.isRequired
  })?.isRequired,
  onSave: PropTypes?.func?.isRequired
};

export default BasicInfoForm;