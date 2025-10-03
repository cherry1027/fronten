import React from 'react';
import AppointmentItem from './AppointmentItem';

function AppointmentList({ appointments, deleteAppointment, updateAppointment }) {
  if (appointments.length === 0) return <p>No appointments scheduled.</p>;

  return (
    <div className="appointment-list">
      {appointments.map((app, index) => (
        <AppointmentItem
          key={index}
          index={index}
          appointment={app}
          deleteAppointment={deleteAppointment}
          updateAppointment={updateAppointment}
        />
      ))}
    </div>
  );
}

export default AppointmentList;
