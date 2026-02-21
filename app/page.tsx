"use client";
import ContactCard from "../components/ContactCard";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Reveal from "../components/Reveal";

export default function Home() {
  return (
    <main className="bg-black text-white scroll-smooth">

      <Navbar />

      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute -top-40 left-1/2 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
        <div className="absolute bottom-0 right-0 h-[400px] w-[400px] rounded-full bg-white/5 blur-3xl" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center space-y-6 px-6"
        >
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Bahodir Sadullayev
          </h1>

          <p className="text-lg text-white/70">
            AI Systems Engineer • Backend Architect • Data Scientist
          </p>

          <div className="flex justify-center gap-4 pt-4">
            <a
              href="#projects"
              className="px-6 py-2 rounded-xl bg-white text-black font-medium hover:scale-105 transition"
            >
              View Projects
            </a>

            <a
              href="#contact"
              className="px-6 py-2 rounded-xl border border-white/20 hover:bg-white/10 hover:scale-105 transition"
            >
              Contact
            </a>
          </div>
        </motion.div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24 max-w-5xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold mb-6">About</h2>
          <p className="text-white/70 leading-relaxed">
            I design intelligent systems combining AI, backend architecture,
            and scalable data infrastructure. Focused on building production-ready,
            modular and scalable solutions.
          </p>
        </Reveal>
      </section>

      {/* SKILLS */}
      <section id="skills" className="py-24 max-w-5xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold mb-10">Core Skills</h2>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <h3 className="font-semibold mb-3">AI & Machine Learning</h3>
              <p className="text-white/70 text-sm">
                NLP, Computer Vision, Model Training, ML from scratch
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <h3 className="font-semibold mb-3">Backend Engineering</h3>
              <p className="text-white/70 text-sm">
                Python, Flask/Django, REST APIs, System Architecture
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
              <h3 className="font-semibold mb-3">Database Systems</h3>
              <p className="text-white/70 text-sm">
                MySQL, PostgreSQL, ORM Design, Migration Strategy
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="py-24 max-w-5xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold mb-6">Projects</h2>
          <p className="text-white/70 mb-8">
            Projects will be published here as they reach production quality. Meanwhile, this page shows my system mindset.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { t: "AI System (in progress)", d: "Model → API → UI pipeline, production-ready structure." },
              { t: "Automation Bot (planned)", d: "Stateful workflows, admin tools, scalable storage." },
              { t: "Computer Vision Toolkit (planned)", d: "Noise removal, segmentation, recognition pipeline." },
            ].map((x) => (
              <div key={x.t} className="p-6 rounded-2xl border border-white/10 bg-white/5 hover:bg-white/10 transition">
                <div className="font-semibold">{x.t}</div>
                <div className="mt-2 text-sm text-white/70">{x.d}</div>
                <div className="mt-4 text-xs text-white/50">Demo: soon • Repo: soon</div>
              </div>
            ))}
          </div>
        </Reveal>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 max-w-5xl mx-auto px-6">
        <Reveal>
          <h2 className="text-3xl font-semibold mb-6">Contact</h2>
          <p className="text-white/70 mb-8">
            If you’re building something serious in AI or backend systems, let’s talk.
            Include your goal and constraints for a faster response.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            <ContactCard
              title="Telegram"
              value="@BAHODIR_SADULLAYEV"
              href="https://t.me/BAHODIR_SADULLAYEV"
            />

            <ContactCard
              title="GitHub"
              value="github.com/BAHODIR1105"
              href="https://github.com/BAHODIR1105"
            />

            <ContactCard
              title="Email"
              value="bahodirsadullayev772@gmail.com"
              href="mailto:bahodirsadullayev772@gmail.com"
            />
          </div>
        </Reveal>
      </section>

    </main>
  );
}