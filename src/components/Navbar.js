import { Link } from "react-router-dom"

export default function Navbar() {
  return (
    <nav className="bg-blue-600 p-4 shadow-md">
      <div className="container mx-auto flex items-center justify-between">
        <Link to="/" className="text-white text-xl font-bold">
          NirogGyan
        </Link>
      </div>
    </nav>
  )
}