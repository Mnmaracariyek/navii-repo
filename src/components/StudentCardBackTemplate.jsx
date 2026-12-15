import React, { forwardRef } from 'react';

const getSealInitials = (name = '') =>
  name
    .replace(/[^A-Za-z ]/g, '')
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 3)
    .map((part) => part[0])
    .join('')
    .toUpperCase();

const UniversitySeal = ({ name = '' }) => {
  const initials = getSealInitials(name) || 'U';

  return (
    <svg
      width="120"
      height="120"
      viewBox="0 0 120 120"
      role="img"
      aria-label={`${name} seal`}
    >
      <circle
        cx="60"
        cy="60"
        r="56"
        fill="none"
        stroke="#4a5568"
        strokeWidth="3"
      />
      <circle
        cx="60"
        cy="60"
        r="48"
        fill="none"
        stroke="#4a5568"
        strokeWidth="1.5"
      />
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fill="#4a5568"
        fontSize="24"
        fontWeight="700"
        fontFamily="Arial, sans-serif"
      >
        {initials}
      </text>
      <text
        x="60"
        y="88"
        textAnchor="middle"
        fill="#4a5568"
        fontSize="8"
        fontFamily="Arial, sans-serif"
        textLength="92"
        lengthAdjust="spacingAndGlyphs"
      >
        {name.toUpperCase()}
      </text>
    </svg>
  );
};

const StudentCardBackTemplate = forwardRef(({ data }, ref) => {
  return (
    <div 
      ref={ref} 
      style={{
        width: '750px',
        height: '480px',
        backgroundColor: '#000',
        borderRadius: '24px',
        overflow: 'hidden',
        fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif",
        display: 'flex',
        flexDirection: 'column'
      }}
    >
      {/* Black magnetic stripe */}
      <div style={{
        height: '75px',
        background: '#000',
        width: '100%'
      }} />

      {/* Content */}
      <div style={{
        flex: 1,
        padding: '30px',
        display: 'flex',
        flexDirection: 'column',
        backgroundColor: 'white'
      }}>
        {/* Address */}
        <div style={{ marginBottom: '22px' }}>
          <div style={{
            fontSize: '15px',
            color: '#666',
            textTransform: 'uppercase',
            marginBottom: '9px',
            letterSpacing: '0.75px'
          }}>
            CARDHOLDER ADDRESS
          </div>
          <div style={{ fontSize: '21px', color: '#333', lineHeight: 1.4 }}>
            {data.address}
          </div>
        </div>

        {/* Notice */}
        <div style={{
          fontSize: '16px',
          color: '#666',
          lineHeight: 1.5,
          margin: '22px 0',
          flex: 1
        }}>
          {data.cardNotice || 'This card is the property of the university and must be returned upon request. If found, please return to the nearest university office.'}
        </div>

        {/* Signature section */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginTop: 'auto'
        }}>
          <div style={{ flex: 1 }}>
            <div style={{
              fontSize: '30px',
              fontFamily: "'Brush Script MT', cursive",
              color: '#333',
              marginBottom: '4px'
            }}>
              {data.studentName}
            </div>
            <div style={{ fontSize: '15px', color: '#999' }}>
              Cardholder Signature
            </div>
          </div>
          <div style={{ width: '120px', height: '120px' }}>
            <UniversitySeal name={data.universityName || 'University'} />
          </div>
        </div>
      </div>
    </div>
  );
});

export default StudentCardBackTemplate;
