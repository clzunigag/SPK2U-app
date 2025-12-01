import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const RegistrationHeader = () => {
  return (
    <div className="text-center mb-8">
      <Link href="/" className="inline-flex items-center space-x-3 mb-6">
        <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
          <Icon name="HeartIcon" size={28} className="text-primary-foreground" />
        </div>
        <div className="text-left">
          <h1 className="text-2xl font-heading font-bold text-foreground">
            HealthConnect
          </h1>
          <p className="text-sm text-muted-foreground">Portal de Salud</p>
        </div>
      </Link>

      <div className="max-w-md mx-auto">
        <h2 className="text-3xl font-heading font-bold text-foreground mb-2">
          Crear Nueva Cuenta
        </h2>
        <p className="text-muted-foreground">
          Únase a nuestra comunidad de salud y acceda a consultas profesionales personalizadas
        </p>
      </div>
    </div>
  );
};

export default RegistrationHeader;