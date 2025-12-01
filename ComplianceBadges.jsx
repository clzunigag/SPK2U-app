import React from 'react';
import Icon from '@/components/ui/AppIcon';

const ComplianceBadges = () => {
  const badges = [
    {
      icon: 'CheckBadgeIcon',
      title: 'ISO 27001',
      subtitle: 'Seguridad de la Información'
    },
    {
      icon: 'ShieldCheckIcon',
      title: 'GDPR',
      subtitle: 'Protección de Datos'
    },
    {
      icon: 'DocumentCheckIcon',
      title: 'HIPAA',
      subtitle: 'Privacidad Médica'
    }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <h3 className="text-sm font-medium text-foreground mb-4 text-center">
        Certificaciones de Cumplimiento
      </h3>
      <div className="flex justify-center space-x-6">
        {badges?.map((badge, index) => (
          <div key={index} className="text-center">
            <div className="w-12 h-12 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Icon name={badge?.icon} size={24} className="text-success" />
            </div>
            <div className="text-xs font-medium text-foreground">{badge?.title}</div>
            <div className="text-xs text-muted-foreground">{badge?.subtitle}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ComplianceBadges;