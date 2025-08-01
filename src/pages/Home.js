import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import mockDoctors from '../mockData/doctors'

function Home() {
  const [searchInput, setSearchInput] = useState('')
  const navigate = useNavigate()

  const filteredDoctors = mockDoctors.filter(doctor =>
    doctor.name.toLowerCase().includes(searchInput.toLowerCase()) ||
    doctor.specialization.toLowerCase().includes(searchInput.toLowerCase())
  )

  return (
    <div className="home-container">
      <h1 className="text-2xl font-bold mb-4 text-center">Find Your Doctor</h1>

      <div className="flex justify-center mb-6">
        <input
          type="text"
          className="search-input border border-gray-300 rounded px-4 py-2 w-full max-w-md"
          placeholder="Search by name or specialization"
          value={searchInput}
          onChange={e => setSearchInput(e.target.value)}
        />
      </div>

      <div className="doctor-list grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 px-4">
        {filteredDoctors.map(doctor => (
          <div
            key={doctor.id}
            className="doctor-card bg-white rounded-lg shadow-md p-4 cursor-pointer hover:shadow-xl transition"
            onClick={() => navigate(`/doctor/${doctor.id}`)}
          >
            <img
              src={doctor.imageUrl}
              alt={doctor.name}
              className="doctor-image w-24 h-24 object-cover rounded-full mx-auto"
            />
            <h3 className="text-lg font-semibold text-center mt-2">{doctor.name}</h3>
            <p className="text-sm text-center text-gray-600">{doctor.specialization}</p>
            <p className={`text-sm text-center mt-1 font-medium ${
              doctor.availability === 'Available Today'
                ? 'text-green-600'
                : doctor.availability === 'Fully Booked'
                ? 'text-red-500'
                : 'text-yellow-500'
            }`}>
              {doctor.availability}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Home