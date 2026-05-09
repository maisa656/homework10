export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-zinc-900 to-indigo-950 text-white overflow-hidden">
      
      {/* HERO SECTION */}
      <section className="flex flex-col items-center justify-center text-center pt-44 px-6">
        
        <p className="uppercase tracking-[8px] text-gray-400 text-sm mb-6">
          Front-End Developer
        </p>

        <h1 className="text-[65px] md:text-[140px] font-black leading-none tracking-[-5px]">
          NIKOLOZ
        </h1>

        <h1 className="text-[65px] md:text-[140px] font-black leading-none tracking-[-5px] mb-6">
          PORTFOLIO
        </h1>

        <p className="max-w-2xl text-gray-300 text-lg leading-8">
          I create modern and responsive websites using React,
          Tailwind CSS and clean UI design principles.
        </p>

        {/* BUTTONS */}
        <div className="flex flex-wrap justify-center gap-4 mt-10">
          
          <button className="bg-white text-black px-8 py-3 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-xl">
            View Projects
          </button>

          <button className="border border-white/20 px-8 py-3 rounded-full hover:bg-white hover:text-black transition duration-300">
            Contact Me
          </button>

        </div>
      </section>

      {/* SCROLLING TEXT */}
      <div className="mt-28 border-y border-white/10 py-6 overflow-hidden whitespace-nowrap">
        <div className="animate-marquee inline-block text-3xl font-bold text-white/80">
          REACT ✦ TAILWIND ✦ JAVASCRIPT ✦ UI/UX ✦ FRONTEND ✦ DESIGN ✦ REACT ✦ TAILWIND ✦ JAVASCRIPT ✦
        </div>
      </div>

      {/* CARDS SECTION */}
      <section className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6 py-20">
        
        {/* CARD 1 */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[30px] p-8 hover:-translate-y-2 hover:bg-white/10 transition duration-300 shadow-2xl">
          
          <div className="text-5xl mb-5">💻</div>

          <h2 className="text-2xl font-bold mb-4">
            Modern Development
          </h2>

          <p className="text-gray-300 leading-7">
            Building fast and scalable React applications with modern technologies.
          </p>
        </div>

        {/* CARD 2 */}
        <div className="bg-white text-black rounded-[30px] p-8 hover:-translate-y-2 transition duration-300 shadow-2xl">
          
          <div className="text-5xl mb-5">🎨</div>

          <h2 className="text-2xl font-bold mb-4">
            Clean UI Design
          </h2>

          <p className="text-gray-700 leading-7">
            Minimal, aesthetic and user-friendly interfaces inspired by modern web trends.
          </p>
        </div>

        {/* CARD 3 */}
        <div className="bg-white/5 backdrop-blur-lg border border-white/10 rounded-[30px] p-8 hover:-translate-y-2 hover:bg-white/10 transition duration-300 shadow-2xl">
          
          <div className="text-5xl mb-5">🚀</div>

          <h2 className="text-2xl font-bold mb-4">
            Performance
          </h2>

          <p className="text-gray-300 leading-7">
            Optimized layouts and responsive experiences for every device.
          </p>
        </div>

      </section>
    </div>
  )
}