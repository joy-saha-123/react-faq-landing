export default function Home() {
  return (
    <section className="bg-slate-900 text-white py-20 px-6 text-center">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Welcome to Our Platform
        </h1>
        <p className="text-lg md:text-xl text-slate-300 mb-8">
          Build modern, responsive, and high-performance web applications easily with React and Tailwind CSS.
        </p>
        <div className="flex justify-center gap-4">
          <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition">
            Get Started
          </button>
          <button className="bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold px-6 py-3 rounded-lg border border-slate-700 transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}