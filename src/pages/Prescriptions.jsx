import React, { useState } from 'react';

function Prescription() {
  const [formData, setFormData] = useState({
    patientName: '',
    age: '',
    gender: '',
    date: '',
    diagnosis: '',
    medicines: '',
    advice: '',
    doctorName: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('Prescription submitted successfully!');
    // Replace with API call or PDF generation if needed
  };

  return (
    <div className="min-h-screen flex justify-center bg-gray-100 p-6 pt-24">
      <form
        onSubmit={handleSubmit}
        className="bg-white shadow-lg rounded-xl p-8 w-full max-w-2xl space-y-6"
      >
        <h2 className="text-2xl font-bold text-blue-700 text-center">
          Medical Prescription
        </h2>

        {/* Patient Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-700 font-medium mb-1">Patient Name</label>
            <input
              type="text"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-3 py-2 rounded"
              placeholder="John Doe"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-3 py-2 rounded"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-3 py-2 rounded"
              placeholder="e.g. 35"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1">Gender</label>
            <select
              name="gender"
              value={formData.gender}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 px-3 py-2 rounded"
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
            </select>
          </div>
        </div>

        {/* Diagnosis */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Diagnosis</label>
          <textarea
            name="diagnosis"
            value={formData.diagnosis}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 px-3 py-2 rounded"
            rows={3}
            placeholder="Enter diagnosis details"
          ></textarea>
        </div>

        {/* Medicines */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Prescribed Medicines</label>
          <textarea
            name="medicines"
            value={formData.medicines}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 px-3 py-2 rounded"
            rows={4}
            placeholder="Medicine name - dosage - frequency"
          ></textarea>
        </div>

        {/* Advice */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Advice / Instructions</label>
          <textarea
            name="advice"
            value={formData.advice}
            onChange={handleChange}
            className="w-full border border-gray-300 px-3 py-2 rounded"
            rows={3}
            placeholder="e.g. Drink plenty of fluids, rest, etc."
          ></textarea>
        </div>

        {/* Doctor */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">Doctor's Name</label>
          <input
            type="text"
            name="doctorName"
            value={formData.doctorName}
            onChange={handleChange}
            required
            className="w-full border border-gray-300 px-3 py-2 rounded"
            placeholder="Dr. Smith"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Prescription
        </button>
      </form>
    </div>
  );
}

export default Prescription;
