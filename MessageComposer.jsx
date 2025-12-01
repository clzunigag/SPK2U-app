'use client';

import React, { useState } from 'react';
import PropTypes from 'prop-types';
import Icon from '@/components/ui/AppIcon';

const MessageComposer = ({ onSendMessage, selectedPatient }) => {
  const [message, setMessage] = useState('');
  const [showTemplates, setShowTemplates] = useState(false);
  const [showPrescription, setShowPrescription] = useState(false);
  const [prescriptionData, setPrescriptionData] = useState({
    medication: '',
    dosage: '',
    frequency: '',
    duration: ''
  });

  const messageTemplates = [
    {
      id: 1,
      title: 'Saludo inicial',
      content: 'Hola, soy el Dr. [Nombre]. He recibido su consulta y estaré encantado de ayudarle. ¿Podría contarme más detalles sobre su situación?'
    },
    {
      id: 2,
      title: 'Solicitar información',
      content: 'Para poder ayudarle mejor, necesito que me proporcione algunos datos adicionales: ¿Desde cuándo presenta estos síntomas? ¿Ha tomado algún medicamento?'
    },
    {
      id: 3,
      title: 'Recomendación general',
      content: 'Basándome en la información proporcionada, le recomiendo seguir estas indicaciones. Si los síntomas persisten o empeoran, no dude en contactarme nuevamente.'
    },
    {
      id: 4,
      title: 'Cita presencial',
      content: 'Considero necesario que acuda a una consulta presencial para realizar un examen más detallado. ¿Podríamos programar una cita en los próximos días?'
    },
    {
      id: 5,
      title: 'Seguimiento',
      content: '¿Cómo se encuentra después de seguir las recomendaciones? Me gustaría conocer su evolución para ajustar el tratamiento si es necesario.'
    }
  ];

  const handleSendMessage = () => {
    if (message?.trim() && selectedPatient) {
      onSendMessage({
        type: 'text',
        content: message?.trim(),
        patientId: selectedPatient
      });
      setMessage('');
    }
  };

  const handleSendPrescription = () => {
    if (prescriptionData?.medication && prescriptionData?.dosage && selectedPatient) {
      onSendMessage({
        type: 'prescription',
        patientId: selectedPatient,
        ...prescriptionData
      });
      setPrescriptionData({
        medication: '',
        dosage: '',
        frequency: '',
        duration: ''
      });
      setShowPrescription(false);
    }
  };

  const handleTemplateSelect = (template) => {
    setMessage(template?.content);
    setShowTemplates(false);
  };

  const handleKeyPress = (e) => {
    if (e?.key === 'Enter' && !e?.shiftKey) {
      e?.preventDefault();
      handleSendMessage();
    }
  };

  if (!selectedPatient) {
    return (
      <div className="p-6 border-t border-border bg-muted/50 text-center">
        <Icon name="ChatBubbleLeftRightIcon" size={32} className="text-muted-foreground mx-auto mb-2" />
        <p className="text-muted-foreground">Selecciona un paciente para comenzar la conversación</p>
      </div>
    );
  }

  return (
    <div className="border-t border-border bg-card">
      {/* Templates Dropdown */}
      {showTemplates && (
        <div className="border-b border-border p-4">
          <h4 className="text-sm font-heading font-medium text-foreground mb-3">
            Plantillas de Respuesta
          </h4>
          <div className="grid gap-2 max-h-40 overflow-y-auto">
            {messageTemplates?.map((template) => (
              <button
                key={template?.id}
                onClick={() => handleTemplateSelect(template)}
                className="text-left p-3 rounded-card border border-border hover:bg-muted transition-colors duration-200"
              >
                <div className="font-medium text-sm text-foreground mb-1">
                  {template?.title}
                </div>
                <div className="text-xs text-muted-foreground line-clamp-2">
                  {template?.content}
                </div>
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Prescription Form */}
      {showPrescription && (
        <div className="border-b border-border p-4">
          <h4 className="text-sm font-heading font-medium text-foreground mb-3 flex items-center">
            <Icon name="ClipboardDocumentListIcon" size={16} className="mr-2" />
            Crear Receta Médica
          </h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Medicamento
              </label>
              <input
                type="text"
                value={prescriptionData?.medication}
                onChange={(e) => setPrescriptionData(prev => ({
                  ...prev,
                  medication: e?.target?.value
                }))}
                className="w-full px-3 py-2 border border-border rounded-card focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Nombre del medicamento"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Dosis
              </label>
              <input
                type="text"
                value={prescriptionData?.dosage}
                onChange={(e) => setPrescriptionData(prev => ({
                  ...prev,
                  dosage: e?.target?.value
                }))}
                className="w-full px-3 py-2 border border-border rounded-card focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="ej. 500mg"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Frecuencia
              </label>
              <input
                type="text"
                value={prescriptionData?.frequency}
                onChange={(e) => setPrescriptionData(prev => ({
                  ...prev,
                  frequency: e?.target?.value
                }))}
                className="w-full px-3 py-2 border border-border rounded-card focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="ej. Cada 8 horas"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1">
                Duración
              </label>
              <input
                type="text"
                value={prescriptionData?.duration}
                onChange={(e) => setPrescriptionData(prev => ({
                  ...prev,
                  duration: e?.target?.value
                }))}
                className="w-full px-3 py-2 border border-border rounded-card focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="ej. 7 días"
              />
            </div>
          </div>
          <div className="flex justify-end space-x-2 mt-4">
            <button
              onClick={() => setShowPrescription(false)}
              className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              Cancelar
            </button>
            <button
              onClick={handleSendPrescription}
              className="px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded-button hover:bg-primary/90 transition-colors duration-200"
            >
              Enviar Receta
            </button>
          </div>
        </div>
      )}
      {/* Message Input */}
      <div className="p-4">
        <div className="flex items-end space-x-3">
          <div className="flex-1">
            <textarea
              value={message}
              onChange={(e) => setMessage(e?.target?.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe tu respuesta médica..."
              className="w-full px-4 py-3 border border-border rounded-card resize-none focus:ring-2 focus:ring-primary focus:border-transparent"
              rows="3"
            />
          </div>
          
          <div className="flex flex-col space-y-2">
            <button
              onClick={() => setShowTemplates(!showTemplates)}
              className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200"
              title="Plantillas"
            >
              <Icon name="DocumentTextIcon" size={20} />
            </button>
            
            <button
              onClick={() => setShowPrescription(!showPrescription)}
              className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200"
              title="Crear receta"
            >
              <Icon name="ClipboardDocumentListIcon" size={20} />
            </button>
            
            <button
              className="p-2 text-muted-foreground hover:text-primary hover:bg-muted rounded-button transition-colors duration-200"
              title="Adjuntar archivo"
            >
              <Icon name="PaperClipIcon" size={20} />
            </button>
            
            <button
              onClick={handleSendMessage}
              disabled={!message?.trim()}
              className="p-2 bg-primary text-primary-foreground rounded-button hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
              title="Enviar mensaje"
            >
              <Icon name="PaperAirplaneIcon" size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

MessageComposer.propTypes = {
  onSendMessage: PropTypes?.func?.isRequired,
  selectedPatient: PropTypes?.string
};

export default MessageComposer;