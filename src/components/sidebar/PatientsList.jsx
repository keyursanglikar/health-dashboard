import React from 'react';
import PatientItem from './PatientItem';

const PatientsList = ({ patients, selectedPatient, onSelectPatient }) => {
  console.log('PatientsList - selectedPatient:', selectedPatient);
  console.log('PatientsList - patients:', patients);

  if (!patients || patients.length === 0) {
    return (
      <section className="patients">
        <h2>Patients</h2>
        <p>No patients available</p>
      </section>
    );
  }

  return (
    <section className="patients">
      <h2>Patients</h2>
      <ul className="patient-list">
        {patients.map((patient) => (
          <PatientItem
            key={patient.name}
            patient={patient}
            isActive={selectedPatient?.name === patient.name}
            onClick={() => onSelectPatient(patient)}
          />
        ))}
      </ul>
    </section>
  );
};

export default PatientsList;