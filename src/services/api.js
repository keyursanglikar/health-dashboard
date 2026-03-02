import axios from 'axios';

const API_BASE_URL = 'https://fedskillstest.coalitiontechnologies.workers.dev';

// Create axios instance with Basic Authentication
const api = axios.create({
  baseURL: API_BASE_URL,
  auth: {
    username: 'coalition',
    password: 'skills-test'
  },
  headers: {
    'Content-Type': 'application/json',
  }
});

export const fetchPatients = async () => {
  try {
    console.log('Fetching patients...');
    const response = await api.get('/patients');
    console.log('Patients API Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching patients:', error);
    throw error;
  }
};

export const fetchPatientDetails = async (patientId) => {
  try {
    console.log(`Fetching details for patient ID: ${patientId}`);
    const response = await api.get(`/patients/${patientId}`);
    console.log('Patient Details Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching patient details:', error);
    throw error;
  }
};

export const fetchDiagnosisHistory = async (patientId) => {
  try {
    console.log(`Fetching diagnosis history for patient ID: ${patientId}`);
    const response = await api.get(`/patients/${patientId}/diagnosis-history`);
    console.log('Diagnosis History Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching diagnosis history:', error);
    throw error;
  }
};

export const fetchLabResults = async (patientId) => {
  try {
    console.log(`Fetching lab results for patient ID: ${patientId}`);
    const response = await api.get(`/patients/${patientId}/lab-results`);
    console.log('Lab Results Response:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error fetching lab results:', error);
    throw error;
  }
};