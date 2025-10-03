import React, { useState, useEffect } from 'react';

function AppointmentForm({ addAppointment, existingAppointment, onUpdate }) {
  const [patientName, setPatientName] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  useEffect(() => {
    if (existingAppointment) {
      setPatientName(existingAppointment.patientName);
      setDoctorName(existingAppointment.doctorName);
      setDate(existingAppointment.date);
      setTime(existingAppointment.time);
    }
  }, [existingAppointment]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!patientName || !doctorName || !date || !time) {
      alert('Please fill all fields');
      return;
    }
    const newAppointment = { patientName, doctorName, date, time };
    if (existingAppointment) {
      onUpdate(newAppointment);
    } else {
      addAppointment(newAppointment);
    }
    setPatientName('');
    setDoctorName('');
    setDate('');
    setTime('');
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Patient Name"
        value={patientName}
        onChange={(e) => setPatientName(e.target.value)}
      />
      <input
        type="text"
        placeholder="Doctor Name"
        value={doctorName}
        onChange={(e) => setDoctorName(e.target.value)}
      />
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
      <button type="submit">{existingAppointment ? 'Update Appointment' : 'Add Appointment'}</button>
    </form>
  );
}

export default AppointmentForm;
