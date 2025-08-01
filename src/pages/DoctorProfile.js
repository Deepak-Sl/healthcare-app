import { useParams, useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import mockDoctors from "../mockData/doctors"

export default function DoctorProfile() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [doctor, setDoctor] = useState(null)

  useEffect(() => {
    const foundDoctor = mockDoctors.find(doc => doc.id === id)
    setDoctor(foundDoctor)
  }, [id])

  if (!doctor) {
    return (
      <div className="text-center text-xl p-10 font-medium text-gray-600">
        Loading doctor information...
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto p-6 mt-6 bg-white shadow-lg rounded-lg">
      <div className="flex flex-col items-center">
        <img
          src={doctor.imageUrl}
          alt={doctor.name}
          className="w-32 h-32 object-cover rounded-full shadow-md"
        />
        <h2 className="text-2xl font-semibold mt-4">{doctor.name}</h2>
        <p className="text-gray-600 text-lg">{doctor.specialization}</p>
        <p className={`mt-2 font-medium ${
          doctor.availability === 'Available Today'
            ? 'text-green-600'
            : doctor.availability === 'Fully Booked'
            ? 'text-red-500'
            : 'text-yellow-500'
        }`}>
          {doctor.availability}
        </p>
        <p className="text-gray-700 mt-4 text-center max-w-md">{doctor.details}</p>

        <button
          className="mt-6 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
          onClick={() => navigate(`/book/${doctor.id}`)}
        >
          Book Appointment
        </button>
      </div>
    </div>
  )
}