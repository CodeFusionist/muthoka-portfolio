import { useEffect } from "react";
import { motion } from "framer-motion";

export default function App() {

  useEffect(() => {
    document.documentElement.style.scrollBehavior = "smooth";
  }, []);

  // base animation
  const fadeUp = {
    hidden: { opacity: 0, y: 40 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  // stagger container (for lists)
  const stagger = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  return (
    <div className="bg-white text-gray-900">

      {/* HERO */}
      <section className="min-h-screen flex items-center justify-center px-6 border-b">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="text-center max-w-3xl"
        >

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
              className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition duration-300"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-3 border border-green-600 text-green-700 rounded-full hover:bg-green-600 hover:text-white transition duration-300"
            >
              Contact
            </a>

          </div>

        </motion.div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 px-6 bg-gray-50">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto"
        >

          <h2 className="text-3xl font-semibold mb-12 text-center">
            Featured <span className="text-green-600">Systems</span>
          </h2>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >

            {[ 
              {
                title: "Findora",
                desc: "Lost & Found mobile system built with Flutter and Supabase.",
                tech: "Flutter • Supabase • Realtime"
              },
              {
                title: "Maternal Health SMS System",
                desc: "SMS-based antenatal system for rural Kenya using basic phones.",
                tech: "PHP • MySQL • SMS"
              },
              {
                title: "Kibwezi Lost & Found",
                desc: "Web system with claim workflows and admin dashboards.",
                tech: "PHP • MySQL • Admin"
              }
            ].map((project, i) => (

              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -6 }}
                className="p-6 bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition"
              >
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{project.desc}</p>
                <p className="text-xs text-gray-500">{project.tech}</p>
              </motion.div>

            ))}

          </motion.div>

        </motion.div>
      </section>

      {/* IMPACT */}
      <section className="py-24 px-6 bg-green-50 border-t border-green-200">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-5xl mx-auto text-center"
        >

          <h2 className="text-3xl font-semibold mb-6">
            Why I Build Systems <span className="text-green-600">This Way</span>
          </h2>

          <p className="text-gray-700 mb-12 max-w-2xl mx-auto">
            Most systems fail because they ignore real-world constraints. 
            My work focuses on solutions that actually function in everyday environments.
          </p>

          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 gap-8 text-left"
          >

            {[
              "Real Constraints First",
              "Simple Systems Win",
              "End-to-End Thinking",
              "Health Tech Focus"
            ].map((title, i) => (

              <motion.div
                key={i}
                variants={fadeUp}
                whileHover={{ y: -4 }}
                className="p-6 bg-white border rounded-xl hover:shadow-sm transition"
              >
                <h3 className="font-semibold mb-2">{title}</h3>
                <p className="text-gray-600 text-sm">
                  Built for real-world environments, not ideal conditions.
                </p>
              </motion.div>

            ))}

          </motion.div>

        </motion.div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 px-6 border-t">

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-3xl mx-auto text-center"
        >

          <h2 className="text-3xl font-semibold mb-4">
            Let’s Work Together
          </h2>

          <p className="text-gray-600 mb-10">
            Open to opportunities in systems development and health tech.
          </p>

          <div className="flex flex-col md:flex-row gap-3 justify-center">

            <a
              href="mailto:muthokatitus@gmail.com"
              className="px-6 py-3 bg-green-600 text-white rounded-full hover:bg-green-700 transition"
            >
              Email
            </a>

            <a
              href="https://www.linkedin.com/in/muthai-titus-muthoka/"
              target="_blank"
              className="px-6 py-3 border border-green-600 text-green-700 rounded-full hover:bg-green-600 hover:text-white transition"
            >
              LinkedIn
            </a>

            <a
              href="https://github.com/CodeFusionist"
              target="_blank"
              className="px-6 py-3 border border-gray-300 rounded-full hover:border-green-600 transition"
            >
              GitHub
            </a>

          </div>

          <p className="text-xs text-gray-400 mt-10">
            © {new Date().getFullYear()} Muthoka Tito
          </p>

        </motion.div>
      </section>

    </div>
  );
}