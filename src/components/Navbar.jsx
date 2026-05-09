import { NavLink } from 'react-router-dom'

export default function Navbar() {

  const navStyle = ({ isActive }) =>
    isActive
      ? "text-black bg-white px-5 py-2 rounded-full font-semibold shadow-md transition"
      : "text-white/80 hover:text-white px-5 py-2 rounded-full hover:bg-white/10 transition duration-300"

  return (
    <header className="fixed top-0 left-0 w-full z-50 px-6 pt-5">
      
      <nav
        className="max-w-6xl mx-auto grid grid-cols-3 items-center
        bg-black/30 backdrop-blur-xl border border-white/10
        rounded-full px-6 py-4 shadow-2xl"
      >

        {/* LOGO */}
        <h1 className="text-3xl font-black text-white tracking-tight">
          N.
        </h1>

        {/* ROUTES */}
        <div className="flex items-center justify-center gap-3">
          
          <NavLink to="/" className={navStyle}>
            Home
          </NavLink>

          <NavLink to="/projects" className={navStyle}>
            Projects
          </NavLink>

          <NavLink to="/hobby" className={navStyle}>
            Hobby
          </NavLink>

        </div>

        {/* BUTTON */}
        <button
          className="justify-self-end bg-white text-black px-5 py-2 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
        >
          Contact
        </button>

      </nav>
    </header>
  )
}