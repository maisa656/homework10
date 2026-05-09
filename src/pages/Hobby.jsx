import { Link } from 'react-router-dom'

export default function Hobby() {
  const hobbies = [
    { id: "chess", title: "♟ Playing Chess" },
    { id: "books", title: "📚 Reading Books" },
    { id: "soccer", title: "⚽ Playing Soccer" },
    { id: "movies", title: "🎬 Watching Movies" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-r from-indigo-500 to-purple-600 p-6">
      
      <h1 className="text-3xl font-bold text-white text-center mb-8">
        My Hobbies
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
        
        {hobbies.map((h) => (
          <div
            key={h.id}
            className="bg-white rounded-2xl shadow-md p-5 text-center hover:shadow-xl hover:scale-105 transition duration-300"
          >
            <h2 className="text-lg font-semibold mb-3">{h.title}</h2>

            <Link
              to={`/hobby/${h.id}`}
              className="inline-block mt-2 px-4 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600 transition"
            >
              Show more
            </Link>
          </div>
        ))}

      </div>
    </div>
  )
}