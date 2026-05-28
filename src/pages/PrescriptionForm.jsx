import React, { useState } from 'react';
import axios from 'axios';

const PrescriptionForm = ({ patientId, doctorId }) => {
  const [form, setForm] = useState({ diagnosis: '', medicines: '', notes: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/api/prescriptions', {
      ...form,
      patientId,
      doctorId,
      medicines: form.medicines.split(',').map(m => m.trim())
    });
    alert('Prescription saved!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Write Prescription</h2>
      <input placeholder="Diagnosis" onChange={e => setForm({ ...form, diagnosis: e.target.value })} />
      <input placeholder="Medicines (comma separated)" onChange={e => setForm({ ...form, medicines: e.target.value })} />
      <textarea placeholder="Notes" onChange={e => setForm({ ...form, notes: e.target.value })}></textarea>
      <button type="submit">Submit</button>
    </form>
  );
};

export default PrescriptionForm;
