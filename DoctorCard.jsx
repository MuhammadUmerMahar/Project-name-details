import React, { useState } from "react";

/**
 * Displays a doctor and an associated appointment.
 *
 * Props:
 * - doctor: { name, specialty, experience, location, image }
 * - appointment: { id, date, time, status }
 * - onCancel: callback invoked with the appointment when cancellation is confirmed
 */
export default function DoctorCard({ doctor = {}, appointment = null, onCancel }) {
  const [status, setStatus] = useState(
    appointment?.status || "Scheduled"
  );
  const [isCancelling, setIsCancelling] = useState(false);

  const doctorName = doctor.name || "Doctor";
  const canCancel =
    Boolean(appointment) &&
    status.toLowerCase() !== "cancelled" &&
    status.toLowerCase() !== "completed";

  function handleCancelAppointment() {
    if (!appointment || !canCancel) return;

    const confirmed = window.confirm(
      `Are you sure you want to cancel your appointment with ${doctorName}?`
    );

    if (!confirmed) return;

    setStatus("Cancelled");
    setIsCancelling(true);

    if (typeof onCancel === "function") {
      onCancel({
        ...appointment,
        doctor,
        status: "Cancelled",
      });
    }
  }

  return (
    <article className="doctor-card">
      {doctor.image ? (
        <img className="doctor-card-image" src={doctor.image} alt={doctorName} />
      ) : null}

      <div className="doctor-card-content">
        <h3>{doctorName}</h3>
        {doctor.specialty && <p>{doctor.specialty}</p>}
        {doctor.experience && <p>Experience: {doctor.experience}</p>}
        {doctor.location && <p>Location: {doctor.location}</p>}

        {appointment && (
          <section className="doctor-appointment-details" aria-label="Appointment details">
            <p>Date: {appointment.date || "Not specified"}</p>
            <p>Time: {appointment.time || "Not specified"}</p>
            <p>
              Status: <strong aria-live="polite">{status}</strong>
            </p>

            {canCancel && (
              <button
                type="button"
                onClick={handleCancelAppointment}
                disabled={isCancelling}
                aria-label={`Cancel appointment with ${doctorName}`}
              >
                Cancel Appointment
              </button>
            )}

            {!canCancel && status.toLowerCase() === "cancelled" && (
              <p role="status">This appointment has been cancelled.</p>
            )}
          </section>
        )}
      </div>
    </article>
  );
}
