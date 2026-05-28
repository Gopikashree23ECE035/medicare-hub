import React, { useState } from 'react';
import axios from 'axios';

const LabReportForm = ({ patientId, assistantId }) => {
  const [form, setForm] = useState({ testName: '', result: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    await axios.post('/api/labreports', {
      ...form,
      patientId,
      assistantId
    });
    alert('Lab report uploaded!');
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Upload Lab Report</h2>
      <input placeholder="Test Name" onChange={e => setForm({ ...form, testName: e.target.value })} />
      <textarea placeholder="Result" onChange={e => setForm({ ...form, result: e.target.value })}></textarea>
      <button type="submit">Submit</button>
    </form>
  );
};

export default LabReportForm;
