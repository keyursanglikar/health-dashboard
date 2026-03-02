// import React, { useState, useEffect } from 'react';
// import Navbar from './components/Navbar';
// import PatientsList from './components/Sidebar/PatientsList';
// import BloodPressureChart from './components/Diagnosis/BloodPressureChart';
// import VitalsCard from './components/Diagnosis/VitalsCard';
// import DiagnosticList from './components/Diagnosis/DiagnosticList';
// import ProfileCard from './components/Profile/ProfileCard';
// import LabResults from './components/Profile/LabResults';
// import { fetchPatients, fetchPatientDetails, fetchDiagnosisHistory, fetchLabResults } from './services/api';
// import './App.css';

// function App() {
//   const [patients, setPatients] = useState([]);
//   const [selectedPatient, setSelectedPatient] = useState(null);
//   const [patientDetails, setPatientDetails] = useState(null);
//   const [diagnosisHistory, setDiagnosisHistory] = useState(null);
//   const [labResults, setLabResults] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   // Fetch patients on mount
//   useEffect(() => {
//     const loadPatients = async () => {
//       try {
//         setLoading(true);
//         const data = await fetchPatients();
//         console.log('Raw patients data:', data);
        
//         // Ensure each patient has an ID field
//         const patientsWithIds = data.map(patient => ({
//           ...patient,
//           id: patient.id || patient.patientId || patient._id || patient.userId || Math.random().toString()
//         }));
        
//         setPatients(patientsWithIds);
        
//         // Set Jessica Taylor as active (or first patient if not found)
//         const jessica = patientsWithIds.find(p => p.name === 'Jessica Taylor');
//         setSelectedPatient(jessica || patientsWithIds[0]);
//       } catch (err) {
//         setError('Failed to load patients. Please check your credentials.');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
    
//     loadPatients();
//   }, []);

//   // Fetch patient details when selected patient changes
//   useEffect(() => {
//     if (!selectedPatient) return;
    
//     const loadPatientData = async () => {
//       try {
//         setLoading(true);
//         console.log('Loading data for patient:', selectedPatient);
        
//         const [details, history, labs] = await Promise.all([
//           fetchPatientDetails(selectedPatient.id),
//           fetchDiagnosisHistory(selectedPatient.id),
//           fetchLabResults(selectedPatient.id)
//         ]);
        
//         console.log('Patient Details API Response:', details);
//         console.log('Diagnosis History API Response:', history);
//         console.log('Lab Results API Response:', labs);
        
//         // Transform patient details to match component expectations
//         const transformedDetails = {
//           ...details,
//           // Map various possible field names
//           dateOfBirth: details.dateOfBirth || details.birthDate || details.dob || 'August 23, 1996',
//           gender: details.gender || 'Female',
//           contact: details.contact || details.phone || details.phoneNumber || '(415) 555-1234',
//           emergencyContact: details.emergencyContact || details.emergencyPhone || details.emergency || '(415) 555-5678',
//           insurance: details.insurance || details.insuranceProvider || details.provider || 'Sunrise Health Assurance',
//           diagnosticList: details.diagnosticList || details.diagnoses || details.conditions || []
//         };
        
//         // Transform diagnosis history
//         const transformedHistory = {
//           bloodPressure: {
//             systolic: history?.bloodPressure?.systolic || history?.systolic || [122, 118, 162, 112, 148, 158],
//             diastolic: history?.bloodPressure?.diastolic || history?.diastolic || [108, 64, 108, 92, 72, 78]
//           },
//           vitals: {
//             respiratoryRate: history?.vitals?.respiratoryRate || history?.respiratoryRate || 20,
//             temperature: history?.vitals?.temperature || history?.temperature || 98.6,
//             heartRate: history?.vitals?.heartRate || history?.heartRate || 20,
//             heartRateStatus: history?.vitals?.heartRateStatus || history?.heartRateStatus || "Lower than Average"
//           }
//         };
        
//         setPatientDetails(transformedDetails);
//         setDiagnosisHistory(transformedHistory);
//         setLabResults(labs || []);
//       } catch (err) {
//         setError('Failed to load patient data');
//         console.error(err);
//       } finally {
//         setLoading(false);
//       }
//     };
    
//     loadPatientData();
//   }, [selectedPatient]);

//   if (loading && !patients.length) {
//     return (
//       <div className="loading-container">
//         <div className="loader"></div>
//         <p>Loading dashboard...</p>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="error-container">
//         <h2>Error</h2>
//         <p>{error}</p>
//         <button onClick={() => window.location.reload()}>Retry</button>
//       </div>
//     );
//   }

//   return (
//     <div className="dashboard">
//       <Navbar />
//       <div className="columns-container">
//         <aside className="sidebar">
//           <PatientsList 
//             patients={patients} 
//             selectedPatient={selectedPatient}
//             onSelectPatient={setSelectedPatient}
//           />
//         </aside>
        
//         <main className="main-content">
//           <h1>Diagnosis History</h1>
//           {diagnosisHistory && (
//             <>
//               <BloodPressureChart data={diagnosisHistory} />
//               <div className="vitals-row">
//                 <VitalsCard 
//                   type="respiratory" 
//                   value={diagnosisHistory.vitals?.respiratoryRate || 20}
//                   unit="bpm"
//                   status="Normal"
//                   icon="respiratory"
//                 />
//                 <VitalsCard 
//                   type="temperature" 
//                   value={diagnosisHistory.vitals?.temperature || 98.6}
//                   unit="°F"
//                   status="Normal"
//                   icon="temperature"
//                 />
//                 <VitalsCard 
//                   type="heartRate" 
//                   value={diagnosisHistory.vitals?.heartRate || 20}
//                   unit="bpm"
//                   status={diagnosisHistory.vitals?.heartRateStatus || "Lower than Average"}
//                   icon="heart"
//                 />
//               </div>
//             </>
//           )}
//           <DiagnosticList diagnoses={patientDetails?.diagnosticList || []} />
//         </main>
        
//         <aside className="profile-panel">
//           {patientDetails && (
//             <>
//               <ProfileCard patient={patientDetails} />
//               <LabResults results={labResults} />
//             </>
//           )}
//         </aside>
//       </div>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import PatientsList from './components/sidebar/PatientsList';
import BloodPressureChart from './components/Diagnosis/BloodPressureChart';
import VitalsCard from './components/Diagnosis/VitalsCard';
import DiagnosticList from './components/Diagnosis/DiagnosticList';
import ProfileCard from './components/Profile/ProfileCard';
import LabResults from './components/Profile/LabResults';
import { fetchPatients, fetchPatientDetails, fetchDiagnosisHistory, fetchLabResults } from './services/api';
import './App.css';

function App() {
  const [patients, setPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [patientDetails, setPatientDetails] = useState(null);
  const [diagnosisHistory, setDiagnosisHistory] = useState([]);
  const [labResults, setLabResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch patients on mount
  useEffect(() => {
    const loadPatients = async () => {
      try {
        setLoading(true);
        const data = await fetchPatients();
        console.log('Raw patients data:', data);
        
        setPatients(data);
        
        // Set Jessica Taylor as active (or first patient if not found)
        const jessica = data.find(p => p.name === 'Jessica Taylor');
        setSelectedPatient(jessica || data[0]);
      } catch (err) {
        setError('Failed to load patients. Please check your credentials.');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    
    loadPatients();
  }, []);

  // Fetch all patient data when selected patient changes
  useEffect(() => {
    if (!selectedPatient) return;
    
    const loadPatientData = async () => {
      try {
        setLoading(true);
        console.log('Loading data for patient:', selectedPatient.name);
        
        // Fetch all data in parallel (but API returns ALL patients)
        const [allPatientsDetails, allDiagnosisHistory, allLabResults] = await Promise.all([
          fetchPatientDetails(selectedPatient.id),
          fetchDiagnosisHistory(selectedPatient.id),
          fetchLabResults(selectedPatient.id)
        ]);
        
        console.log('All Patients Details:', allPatientsDetails);
        console.log('All Diagnosis History:', allDiagnosisHistory);
        console.log('All Lab Results:', allLabResults);
        
        // Filter to get ONLY the selected patient's data
        const selectedPatientDetails = allPatientsDetails.find(p => p.name === selectedPatient.name);
        const selectedPatientDiagnosis = allDiagnosisHistory.find(p => p.name === selectedPatient.name);
        const selectedPatientLabResults = allLabResults.find(p => p.name === selectedPatient.name);
        
        console.log('Filtered Patient Details:', selectedPatientDetails);
        console.log('Filtered Diagnosis History:', selectedPatientDiagnosis);
        console.log('Filtered Lab Results:', selectedPatientLabResults);
        
        setPatientDetails(selectedPatientDetails || null);
        setDiagnosisHistory(selectedPatientDiagnosis?.diagnosis_history || []);
        setLabResults(selectedPatientLabResults?.lab_results || []);
        
      } catch (err) {
        setError('Failed to load patient data');
        console.error('Error loading patient data:', err);
      } finally {
        setLoading(false);
      }
    };
    
    loadPatientData();
  }, [selectedPatient]);

  if (loading && !patients.length) {
    return (
      <div className="loading-container">
        <div className="loader"></div>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error-container">
        <h2>Error</h2>
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>Retry</button>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Navbar />
      <div className="columns-container">
        <aside className="sidebar">
          <PatientsList 
            patients={patients} 
            selectedPatient={selectedPatient}
            onSelectPatient={setSelectedPatient}
          />
        </aside>
        
        <main className="main-content">
          <h1>Diagnosis History</h1>
          {diagnosisHistory && diagnosisHistory.length > 0 && (
            <>
              <BloodPressureChart data={diagnosisHistory} />
              <div className="vitals-row">
                {/* Get the most recent vitals from diagnosis_history */}
                <VitalsCard 
                  type="respiratory" 
                  value={diagnosisHistory[0]?.respiratory_rate?.value || 20}
                  unit="bpm"
                  status={diagnosisHistory[0]?.respiratory_rate?.levels || "Normal"}
                  icon="respiratory"
                />
                <VitalsCard 
                  type="temperature" 
                  value={diagnosisHistory[0]?.temperature?.value || 98.6}
                  unit="°F"
                  status={diagnosisHistory[0]?.temperature?.levels || "Normal"}
                  icon="temperature"
                />
                <VitalsCard 
                  type="heartRate" 
                  value={diagnosisHistory[0]?.heart_rate?.value || 78}
                  unit="bpm"
                  status={diagnosisHistory[0]?.heart_rate?.levels || "Lower than Average"}
                  icon="heart"
                />
              </div>
            </>
          )}
          <DiagnosticList diagnoses={patientDetails?.diagnostic_list || []} />
        </main>
        
        <aside className="profile-panel">
          {patientDetails && (
            <>
              <ProfileCard patient={patientDetails} />
              <LabResults results={labResults} />
            </>
          )}
        </aside>
      </div>
    </div>
  );
}

export default App;