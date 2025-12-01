import React from 'react';
import UserRegistrationInteractive from './components/UserRegistrationInteractive';

export const metadata = {
  title: 'Registro de Usuario - HealthConnect',
  description: 'Cree su cuenta en HealthConnect para acceder a consultas médicas profesionales y recursos de salud personalizados.',
};

export default function UserRegistrationPage() {
  const healthInterests = [
    { id: "cardiologia", name: "Cardiología" },
    { id: "dermatologia", name: "Dermatología" },
    { id: "endocrinologia", name: "Endocrinología" },
    { id: "gastroenterologia", name: "Gastroenterología" },
    { id: "ginecologia", name: "Ginecología" },
    { id: "neurologia", name: "Neurología" },
    { id: "oftalmologia", name: "Oftalmología" },
    { id: "pediatria", name: "Pediatría" },
    { id: "psicologia", name: "Psicología" },
    { id: "traumatologia", name: "Traumatología" },
    { id: "nutricion", name: "Nutrición" },
    { id: "medicina-general", name: "Medicina General" }
  ];

  const certifications = [
    { id: "iso", name: "ISO 27001", icon: "ShieldCheckIcon" },
    { id: "gdpr", name: "GDPR", icon: "LockClosedIcon" },
    { id: "medical", name: "Certificado Médico", icon: "HeartIcon" }
  ];

  return (
    <UserRegistrationInteractive 
      healthInterests={healthInterests}
      certifications={certifications}
    />
  );
}