import React from 'react';

const PatientItem = ({ patient, isActive, onClick }) => {
  return (
    <li 
      className={`patient-item ${isActive ? 'active' : ''}`} 
      onClick={() => {
        console.log('Patient clicked:', patient);
        onClick(patient);
      }}
      style={{ cursor: 'pointer' }}
    >
      <div className="patient-avatar">
        <img 
          src={patient.profile_picture} 
          alt={patient.name} 
          className="avatar-img"
          onError={(e) => {
            const genderParam = patient.gender?.toLowerCase() === 'female' ? 'women' : 'men';
            e.target.src = `https://randomuser.me/api/portraits/${genderParam}/68.jpg`;
          }}
        />
      </div>
      <div className="patient-info">
        <span className="name">{patient.name}</span>
        <span className="meta">{patient.gender}, {patient.age}</span>
      </div>
      <svg width="18" height="3.714" viewBox="0 0 18 3.714">
        <path d="M191.09-536.285a1.788,1.788,0,0,1-1.312-.546,1.788,1.788,0,0,1-.546-1.312,1.788,1.788,0,0,1,.546-1.312A1.788,1.788,0,0,1,191.09-540a1.788,1.788,0,0,1,1.312.546,1.788,1.788,0,0,1,.546,1.312,1.788,1.788,0,0,1-.546,1.312A1.788,1.788,0,0,1,191.09-536.285Zm7.143,0a1.788,1.788,0,0,1-1.312-.546,1.788,1.788,0,0,1-.546-1.312,1.788,1.788,0,0,1,.546-1.312A1.788,1.788,0,0,1,198.233-540a1.788,1.788,0,0,1,1.312.546,1.788,1.788,0,0,1,.546,1.312,1.788,1.788,0,0,1-.546,1.312A1.788,1.788,0,0,1,198.233-536.285Z" transform="translate(-189.233 539.999)" fill="#072635"/>
      </svg>
    </li>
  );
};

export default PatientItem;