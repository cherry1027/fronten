import React, { useState } from 'react';
import AppointmentForm from './AppointmentForm';

function AppointmentItem({ appointment, index, deleteAppointment, updateAppointment }) {
  const [isEditing, setIsEditing] = useState(false);

  const handleUpdate = (updated) => {
    updateAppointment(index, updated);
    setIsEditing(false);
  };

  return (
    <div className="appointment-item">
      {isEditing ? (
        <AppointmentForm existingAppointment={appointment} onUpdate={handleUpdate} />
      ) : (
        <>
          <div className="appointment-details">
            <strong>Patient:</strong> {appointment.patientName}
            <strong>Doctor:</strong> {appointment.doctorName}
            <span>Date: {appointment.date}</span>
            <span>Time: {appointment.time}</span>
          </div>
          <div>
            <button className="edit-btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="delete-btn" onClick={() => deleteAppointment(index)}>Delete</button>
          </div>
        </>
      )}
    </div>
  );
}

export default AppointmentItem;
