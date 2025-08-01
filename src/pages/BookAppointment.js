import { useParams, useNavigate } from "react-router-dom"
import { useState } from "react"
import mockDoctors from "../mockData/doctors"

export default function BookAppointment() {
  const { id } = useParams()
  const navigate = useNavigate()
  const doctor = mockDoctors.find(doc => doc.id === id)

  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [date, setDate] = useState("")
  const [time, setTime] = useState("")
  const [confirmed, setConfirmed] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name && email && date && time) {
      setConfirmed(true)
    }
  }

  if (!doctor) {
    return (
      <div className="text-center text-red-500 text-lg mt-10">
        Doctor not found
      </div>
    )
  }

  // Block if doctor is not available
  if (!doctor.availability.toLowerCase().includes("available")) {
    return (
      <div className="text-center text-yellow-600 text-lg mt-10">
        Dr. {doctor.name} is currently <strong>{doctor.availability}</strong> and cannot accept appointments.
        <div className="mt-4">
          <button
            onClick={() => navigate("/")}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Back to Home
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-xl mx-auto bg-white shadow-md p-6 rounded-lg mt-8">
      <div className="flex flex-col items-center mb-6">
        <img
          src={doctor.imageUrl}
          alt={doctor.name}
          className="w-24 h-24 rounded-full object-cover shadow"
        />
        <h2 className="text-xl font-semibold mt-3">{doctor.name}</h2>
        <p className="text-gray-600">{doctor.specialization}</p>
      </div>

      {confirmed ? (
        <div className="text-center text-green-600 font-medium text-lg">
          ✅ Appointment confirmed with <span className="font-semibold">{doctor.name}</span> on <span className="underline">{date}</span> at <span className="underline">{time}</span>.<br />
          A confirmation email has been sent to <span className="font-semibold">{email}</span>.
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block font-medium mb-1">Your Name</label>
            <input
              type="text"
              className="w-full border border-gray-300 p-2 rounded"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Email</label>
            <input
              type="email"
              className="w-full border border-gray-300 p-2 rounded"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Appointment Date</label>
            <input
              type="date"
              className="w-full border border-gray-300 p-2 rounded"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </div>

          <div>
            <label className="block font-medium mb-1">Appointment Time</label>
            <input
              type="time"
              className="w-full border border-gray-300 p-2 rounded"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
          >
            Confirm Appointment
          </button>
        </form>
      )}
    </div>
  )
}