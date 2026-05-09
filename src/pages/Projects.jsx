export default function Projects() {
  const projects = [
    {
      id: 1,
      name: "Ecommerce Website",
      desc: "Modern online store built with React.",
    },
    {
      id: 2,
      name: "Movie App",
      desc: "Movie search app using API.",
    },
    {
      id: 3,
      name: "Portfolio",
      desc: "Personal portfolio website.",
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-800 p-8">
      
      <h1 className="text-4xl text-white font-bold text-center mb-10">
        My Projects
      </h1>

      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
        
        {projects.map((project) => (
          <div
            key={project.id}
            className="bg-white/10 backdrop-blur-md border border-white/10 rounded-2xl p-6 text-white hover:scale-105 transition duration-300 shadow-xl"
          >
            <h2 className="text-2xl font-semibold mb-3">
              {project.name}
            </h2>

            <p className="text-gray-300 mb-5">
              {project.desc}
            </p>

            <button className="px-4 py-2 bg-indigo-500 rounded-lg hover:bg-indigo-600 transition">
              View Project
            </button>
          </div>
        ))}

      </div>
    </div>
  )
}