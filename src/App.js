import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import AppointmentForm from './components/AppointmentForm';
import AppointmentList from './components/AppointmentList';

function App() {
  const [appointments, setAppointments] = useState(() => {
    // Load from localStorage
    const saved = localStorage.getItem('appointments');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('appointments', JSON.stringify(appointments));
  }, [appointments]);

  const addAppointment = (appointment) => {
    setAppointments([...appointments, appointment]);
  };

  const deleteAppointment = (index) => {
    setAppointments(appointments.filter((_, i) => i !== index));
  };

  const updateAppointment = (index, updated) => {
    const updatedList = appointments.map((app, i) => (i === index ? updated : app));
    setAppointments(updatedList);
  };

  return (
    <div className="app-container">
      <Header />
      <AppointmentForm addAppointment={addAppointment} />
      <AppointmentList
        appointments={appointments}
        deleteAppointment={deleteAppointment}
        updateAppointment={updateAppointment}
      />
    </div>
  );
}

export default App;
