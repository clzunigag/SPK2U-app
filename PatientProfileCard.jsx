import React from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';

const PatientProfileCard = ({ patient }) => {
  if (!patient) {
    return (
      <div className="bg-card border border-border rounded-card p-6 text-center">
        <Icon name="UserIcon" size={48} className="text-muted-foreground mx-auto mb-4" />
        <p className="text-muted-foreground">Selecciona un paciente para ver su perfil</p>
      </div>
    );
  }

  return (
    <div className="bg-card border border-border rounded-card p-6">
      <div className="flex items-start space-x-4 mb-6">
        <div className="relative">
          <AppImage
            src={patient?.avatar}
            alt={patient?.avatarAlt}
            className="w-16 h-16 rounded-full object-cover"
          />
          <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-2 border-card ${
            patient?.status === 'online' ? 'bg-success' : 'bg-muted'
          }`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-xl font-heading font-semibold text-foreground">
              {patient?.name}
            </h3>
            <span className={`px-3 py-1 rounded-full text-sm font-medium ${
              patient?.verified ? 'bg-success text-success-foreground' : 'bg-warning text-warning-foreground'
            }`}>
              {patient?.verified ? 'Verificado' : 'Pendiente'}
            </span>
          </div>
          
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div className="flex items-center space-x-2">
              <Icon name="CalendarIcon" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Edad:</span>
              <span className="text-foreground font-medium">{patient?.age} años</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="MapPinIcon" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Ubicación:</span>
              <span className="text-foreground font-medium">{patient?.location}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="PhoneIcon" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Teléfono:</span>
              <span className="text-foreground font-medium">{patient?.phone}</span>
            </div>
            
            <div className="flex items-center space-x-2">
              <Icon name="EnvelopeIcon" size={16} className="text-muted-foreground" />
              <span className="text-muted-foreground">Email:</span>
              <span className="text-foreground font-medium">{patient?.email}</span>
            </div>
          </div>
        </div>
      </div>
      <div className="space-y-4">
        <div>
          <h4 className="text-sm font-heading font-medium text-foreground mb-2 flex items-center">
            <Icon name="HeartIcon" size={16} className="mr-2 text-primary" />
            Intereses de Salud
          </h4>
          <div className="flex flex-wrap gap-2">
            {patient?.healthInterests?.map((interest, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full"
              >
                {interest}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-sm font-heading font-medium text-foreground mb-2 flex items-center">
            <Icon name="ClockIcon" size={16} className="mr-2 text-primary" />
            Historial de Consultas
          </h4>
          <div className="text-sm text-muted-foreground">
            <p>Total de consultas: <span className="text-foreground font-medium">{patient?.totalConsultations}</span></p>
            <p>Última consulta: <span className="text-foreground font-medium">{patient?.lastConsultation}</span></p>
            <p>Tiempo promedio de respuesta: <span className="text-foreground font-medium">{patient?.avgResponseTime}</span></p>
          </div>
        </div>

        {patient?.medicalNotes && (
          <div>
            <h4 className="text-sm font-heading font-medium text-foreground mb-2 flex items-center">
              <Icon name="DocumentTextIcon" size={16} className="mr-2 text-primary" />
              Notas Médicas
            </h4>
            <div className="bg-muted p-3 rounded-card text-sm text-muted-foreground">
              {patient?.medicalNotes}
            </div>
          </div>
        )}

        <div>
          <h4 className="text-sm font-heading font-medium text-foreground mb-2 flex items-center">
            <Icon name="ExclamationTriangleIcon" size={16} className="mr-2 text-warning" />
            Alergias y Condiciones
          </h4>
          <div className="space-y-1">
            {patient?.allergies?.length > 0 ? (
              patient?.allergies?.map((allergy, index) => (
                <span
                  key={index}
                  className="inline-block px-2 py-1 bg-warning/10 text-warning text-xs rounded mr-2"
                >
                  {allergy}
                </span>
              ))
            ) : (
              <span className="text-sm text-muted-foreground">Sin alergias conocidas</span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

PatientProfileCard.propTypes = {
  patient: PropTypes?.shape({
    id: PropTypes?.string?.isRequired,
    name: PropTypes?.string?.isRequired,
    avatar: PropTypes?.string?.isRequired,
    avatarAlt: PropTypes?.string?.isRequired,
    age: PropTypes?.number?.isRequired,
    location: PropTypes?.string?.isRequired,
    phone: PropTypes?.string?.isRequired,
    email: PropTypes?.string?.isRequired,
    status: PropTypes?.oneOf(['online', 'offline'])?.isRequired,
    verified: PropTypes?.bool?.isRequired,
    healthInterests: PropTypes?.arrayOf(PropTypes?.string)?.isRequired,
    totalConsultations: PropTypes?.number?.isRequired,
    lastConsultation: PropTypes?.string?.isRequired,
    avgResponseTime: PropTypes?.string?.isRequired,
    medicalNotes: PropTypes?.string,
    allergies: PropTypes?.arrayOf(PropTypes?.string)?.isRequired
  })
};

export default PatientProfileCard;