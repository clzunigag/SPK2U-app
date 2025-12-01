import React from 'react';
import PropTypes from 'prop-types';

const QuickResponses = ({ responses, onSelect }) => {
  return (
    <div className="bg-muted/50 p-3 border-t border-border">
      <p className="text-xs text-muted-foreground mb-2">Respuestas rápidas:</p>
      <div className="flex flex-wrap gap-2">
        {responses?.map((response) => (
          <button
            key={response?.id}
            onClick={() => onSelect(response?.text)}
            className="px-3 py-1 bg-card border border-border rounded-full text-xs text-foreground hover:bg-muted transition-colors duration-200"
          >
            {response?.text}
          </button>
        ))}
      </div>
    </div>
  );
};

QuickResponses.propTypes = {
  responses: PropTypes?.arrayOf(
    PropTypes?.shape({
      id: PropTypes?.string?.isRequired,
      text: PropTypes?.string?.isRequired
    })
  )?.isRequired,
  onSelect: PropTypes?.func?.isRequired
};

export default QuickResponses;