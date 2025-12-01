import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';

const LoginHeader = () => {
  return (
    <div className="text-center space-y-6">
      {/* Logo and Brand */}
      <div className="flex flex-col items-center">
        <Link href="/" className="flex items-center space-x-3 mb-4">
          <div className="w-16 h-16 bg-primary rounded-xl flex items-center justify-center shadow-lg">
            <Icon name="HeartIcon" size={32} className="text-primary-foreground" />
          </div>
          <div className="text-left">
            <h1 className="text-2xl font-heading font-bold text-foreground">
              HealthConnect
            </h1>
            <p className="text-sm text-muted-foreground">Portal de Salud</p>
          </div>
        </Link>
      </div>

      {/* Welcome Message */}
      <div className="space-y-2">
        <h2 className="text-3xl font-heading font-bold text-foreground">
          Bienvenido de vuelta
        </h2>
        <p className="text-muted-foreground max-w-md mx-auto">
          Accede a tu cuenta para conectar con profesionales de la salud y gestionar tu bienestar
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-4 max-w-sm mx-auto">
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">500+</div>
          <div className="text-xs text-muted-foreground">Profesionales</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">10K+</div>
          <div className="text-xs text-muted-foreground">Pacientes</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-primary">24/7</div>
          <div className="text-xs text-muted-foreground">Disponible</div>
        </div>
      </div>
    </div>
  );
};

export default LoginHeader;