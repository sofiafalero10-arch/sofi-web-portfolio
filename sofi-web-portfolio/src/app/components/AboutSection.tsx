import { motion } from "motion/react";

export function AboutSection() {
  return (
    <section id="about" className="relative py-24 md:py-32 bg-slate-50 text-black overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] rounded-full blur-[100px] bg-white/60 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[50vw] h-[50vw] rounded-full blur-[120px] bg-gray-200/40 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Text Content */}
          <div className="lg:col-span-7 space-y-8 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter mb-4 uppercase leading-[0.85]">
                Creative <br className="hidden md:block" />
                <span className="font-serif italic font-light text-gray-500 lowercase">communicator</span><br />
                <span className="text-3xl md:text-4xl lg:text-5xl text-gray-400">& storyteller.</span>
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-6 text-lg md:text-xl text-gray-800 font-serif leading-relaxed max-w-2xl"
            >
              <p>
                Hi, I'm Sofía Falero. My practice lies at the intersection of visual media and strategic communications. I am deeply passionate about storytelling, leveraging audiovisual production, photography, and writing to construct compelling narratives.
              </p>
              <p>
                Whether crafting an editorial piece, directing a short film, or capturing the raw emotion of a photograph, my approach is always rooted in authenticity and impact. My work explores the layers of human experience, translating complex ideas into engaging media formats.
              </p>
              <div className="pt-8 flex flex-wrap gap-6 font-sans">
                <a href="#portfolio" className="inline-flex items-center justify-center border border-black bg-black text-white px-8 py-4 uppercase tracking-widest text-xs font-bold hover:bg-white hover:text-black transition-all duration-500">
                  Explore Work
                </a>
                <a href="#contact" className="inline-flex items-center justify-center py-4 uppercase tracking-widest text-xs font-bold text-gray-800 hover:text-black border-b border-transparent hover:border-black transition-colors duration-500">
                  Contact Me
                </a>
              </div>
            </motion.div>
          </div>

          {/* Image */}
          <div className="lg:col-span-5 order-1 lg:order-2 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-[3/4] overflow-hidden bg-gray-200 shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1742473716788-72ec6df8a830?ixlib=rb-4.1.0&auto=format&fit=crop&w=1000&q=80"
                alt="Sofía Falero Portrait"
                className="w-full h-full object-cover filter grayscale contrast-125 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 mix-blend-overlay opacity-20 bg-gradient-to-tr from-black to-transparent" />
            </motion.div>
            
            {/* Decorative element */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute -bottom-6 -left-6 md:-left-12 bg-white p-4 shadow-xl text-xs font-mono uppercase tracking-[0.2em] text-gray-500 z-10"
            >
              Est. 2026
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
