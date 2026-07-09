import Hero from "./components/Hero";
import About from "./components/About";
import Contact from "./components/Contact";

export default function Home() {
  return (
    <main className="bg-slate-950 text-white">
      {/* Hero Section */}
      <Hero />

      {/* About Section */}
      <About />

      {/* Projects Section */}
      <section
        id="projects"
        className="bg-slate-950 px-6 py-24 text-white"
      >
        <div className="mx-auto max-w-6xl">
          <h2 className="mb-10 text-center text-4xl font-bold">
            Projects
          </h2>

          <div className="rounded-3xl border-2 border-dashed border-slate-700 p-16 text-center">
            <h3 className="text-2xl font-semibold text-cyan-400">
              🚀 Projects Coming Soon
            </h3>

            <p className="mt-4 text-slate-400">
              I will add all my future web development projects here.
            </p>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <Contact />
    </main>
  );
}