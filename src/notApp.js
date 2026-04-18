import { useEffect } from "react";

export default function App() {

  // simple scroll behavior enhancement
  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section id="home" className="min-h-screen flex items-center justify-center px-6 border-b">

        <div className="text-center max-w-3xl">

          <p className="text-sm tracking-widest uppercase text-gray-500 mb-4">
            Health Tech • Systems Developer • Kenya
          </p>

          <h1 className="text-5xl md:text-6xl font-semibold mb-6 tracking-tight">
            Muthoka Tito
          </h1>

          <p className="text-lg md:text-xl text-gray-600 leading-relaxed mb-10">
            I build practical systems designed for real-world environments in Kenya — 
            focusing on reliability, simplicity, and low-connectivity usability.
          </p>

          <div className="flex flex-col md:flex-row gap-3 justify-center">

            <a
              href="#projects"
              className="px-6 py-3 border border-black text-black rounded-full hover:bg-black hover:text-white transition duration-300"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-full hover:border-black hover:text-black transition duration-300"
            >
              Contact
            </a>

          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-20 px-6">

        <div className="max-w-5xl mx-auto">

          <h2 className="text-3xl font-semibold mb-10 text-center">
            Featured Systems
          </h2>

          <div className="grid md:grid-cols-3 gap-6">

            {/* Findora */}
            <div className="p-6 border rounded-xl hover:shadow-md transition duration-300">
              <h3 className="text-lg font-semibold mb-2">Findora</h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Lost & Found mobile system built with Flutter and Supabase.
              </p>
              <p className="text-xs text-gray-500">
                Flutter • Supabase • Realtime
              </p>
            </div>

            {/* SMS System */}
            <div className="p-6 border rounded-xl hover:shadow-md transition duration-300">
              <h3 className="text-lg font-semibold mb-2">
                Maternal Health SMS System
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                SMS-based antenatal reminder system for rural Kenya using basic phones.
              </p>
              <p className="text-xs text-gray-500">
                PHP • MySQL • SMS Gateway
              </p>
            </div>

            {/* Kibwezi */}
            <div className="p-6 border rounded-xl hover:shadow-md transition duration-300">
              <h3 className="text-lg font-semibold mb-2">
                Kibwezi Lost & Found
              </h3>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Web system for item tracking with claim verification workflows.
              </p>
              <p className="text-xs text-gray-500">
                PHP • MySQL • Admin Systems
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* IMPACT */}
      <section id="impact" className="py-20 px-6 border-t border-gray-100 bg-gray-50">

        <div className="max-w-4xl mx-auto text-center">

          <h2 className="text-3xl font-semibold mb-6">
            Why I Build Systems This Way
          </h2>

          <p className="text-gray-600 leading-relaxed mb-12">
            My focus is not on complexity — but on systems that actually work in real environments
            where connectivity, devices, and user constraints are limited.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-left">

            <div className="p-6 bg-white border rounded-xl">
              <h3 className="font-semibold mb-2">Real Constraints First</h3>
              <p className="text-gray-600 text-sm">
                Designed for feature phones, low internet, and rural usage conditions.
              </p>
            </div>

            <div className="p-6 bg-white border rounded-xl">
              <h3 className="font-semibold mb-2">Simple Systems Win</h3>
              <p className="text-gray-600 text-sm">
                I prioritize reliability over complexity in every system I build.
              </p>
            </div>

            <div className="p-6 bg-white border rounded-xl">
              <h3 className="font-semibold mb-2">End-to-End Thinking</h3>
              <p className="text-gray-600 text-sm">
                From database design to user workflow — full system responsibility.
              </p>
            </div>

            <div className="p-6 bg-white border rounded-xl">
              <h3 className="font-semibold mb-2">Health Tech Focus</h3>
              <p className="text-gray-600 text-sm">
                Building systems that support maternal health and community impact.
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* CONTACT */}
      <section id="contact" className="py-20 px-6 border-t">

        <div className="max-w-3xl mx-auto text-center">

          <h2 className="text-3xl font-semibold mb-4">
            Let’s Work Together
          </h2>

          <p className="text-gray-600 mb-10">
            Open to internships, collaborations, and systems development roles.
          </p>

          <div className="flex flex-col md:flex-row gap-3 justify-center">

            <a
              href="mailto:muthokatitus@gmail.com"
              className="px-6 py-3 bg-black text-white rounded-full hover:opacity-90 transition"
            >
              Email Me
            </a>

            <a
              href="https://www.linkedin.com/in/muthai-titus-muthoka/"
              target="_blank"
              className="px-6 py-3 border border-black rounded-full hover:bg-black hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/CodeFusionist"
              target="_blank"
              className="px-6 py-3 border border-gray-300 rounded-full hover:border-black transition"
            >
              GitHub
            </a>

          </div>

          <p className="text-xs text-gray-400 mt-10">
            © {new Date().getFullYear()} Muthoka Tito
          </p>

        </div>

      </section>

    </div>
  );
}