import React, { useEffect, useState } from 'react';
import axios from 'axios';
import config from '../config';
import { useNavigate } from 'react-router-dom';

export default function AdminHome() {
  const [patientCount, setPatientCount] = useState(0);
  const [doctorCount, setDoctorCount] = useState(0);
  const [appointmentCount, setAppointmentCount] = useState(0);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/adminlogin');
  };

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/adminlogin');
      return;
    }

    const fetchCounts = async () => {
      try {
        const patientRes = await axios.get(`${config.url}/admin/patientcount`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const doctorRes = await axios.get(`${config.url}/admin/doctorcount`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });
        const appointRes = await axios.get(`${config.url}/admin/appointmentcount`, {
          headers: { 'Authorization': `Bearer ${token}` }
        });

        setPatientCount(patientRes.data);
        setDoctorCount(doctorRes.data);
        setAppointmentCount(appointRes.data);
      } catch (error) {
        console.error("Error fetching counts:", error);
        setError("Error fetching counts: " + (error.response ? error.response.data : error.message));

        if (error.response && error.response.status === 401) {
          localStorage.removeItem('token');
          navigate('/adminlogin');
        }
      }
    };

    fetchCounts();
  }, [navigate]);

  return (
    <div style={{ textAlign: 'center', padding: '30px', backgroundColor: '#f9f9f9', minHeight: '100vh' }}>
      <h2>Welcome to Admin Dashboard</h2>
      
      {error && <p style={{ color: 'red', fontWeight: 'bold' }}>{error}</p>}

      <div style={{ display: 'flex', justifyContent: 'center', gap: '25px', marginTop: '30px', flexWrap: 'wrap' }}>
        <div style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '25px', width: '200px' }}>
          <h3 style={{ marginBottom: '10px', color: '#333' }}>Patients</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#007bff' }}>{patientCount}</p>
        </div>

        <div style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '25px', width: '200px' }}>
          <h3 style={{ marginBottom: '10px', color: '#333' }}>Doctors</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#28a745' }}>{doctorCount}</p>
        </div>

        <div style={{ backgroundColor: '#fff', borderRadius: '12px', boxShadow: '0 4px 10px rgba(0,0,0,0.1)', padding: '25px', width: '200px' }}>
          <h3 style={{ marginBottom: '10px', color: '#333' }}>Appointments</h3>
          <p style={{ fontSize: '28px', fontWeight: 'bold', color: '#ff5722' }}>{appointmentCount}</p>
        </div>
      </div>
    </div>
  );
}