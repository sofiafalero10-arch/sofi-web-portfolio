import { motion } from "motion/react";
import { Play } from "lucide-react";

export function AudiovisualSection() {
  const projects = [
    {
      id: 1,
      title: "Entre Telas",
      thumbnail: "https://img.youtube.com/vi/aJQQRdK6Reg/maxresdefault.jpg",
      url: "https://www.youtube.com/watch?v=aJQQRdK6Reg",
      description:
        "Trailer de documental universitario desarrollado como proyecto semestral. La pieza explora experiencias y percepciones sobre la industria del modelaje desde una perspectiva documental."
    },
    {
      id: 2,
      title: "The Silent Narrative",
      role: "Director & Editor",
      thumbnail: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      description: "A short documentary exploring non-verbal communication in modern society."
    },
    {
      id: 3,
      title: "Creative Processes",
      role: "Producer & Editor",
      thumbnail: "https://images.unsplash.com/photo-1598899134739-24c46f58b8c0?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      description: "Behind the scenes look at modern video production workflows and editing techniques."
    },
    {
      id: 4,
      title: "Light & Shadow",
      role: "Cinematographer",
      thumbnail: "https://images.unsplash.com/photo-1601506521937-0121a7fc2a6b?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      description: "A visual essay on contrasting environments and human resilience."
    }
  ];

  return (
    <section id="audiovisual" className="py-24 md:py-32 bg-white text-black relative overflow-hidden">
      <div className="absolute top-[20%] right-[-5%] w-[40vw] h-[40vw] rounded-full blur-[100px] bg-slate-100/60 pointer-events-none" />
      <div className="absolute bottom-[10%] left-[-10%] w-[35vw] h-[35vw] rounded-full blur-[90px] bg-gray-100/80 pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 text-center"
        >
          <span className="uppercase tracking-[0.2em] text-xs font-bold text-gray-500 mb-4 block">Portfolio</span>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter uppercase mb-4 leading-[0.85]">
            Audiovisual <br className="md:hidden" />
            <span className="font-serif italic font-light text-gray-400 lowercase">Productions</span>
          </h2>
          <p className="text-gray-700 font-serif text-lg max-w-2xl mx-auto mt-6">
            Combining sound, motion, and narrative to create compelling multimedia experiences.
          </p>
        </motion.div>

        <div className="space-y-16 md:space-y-32">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className={`flex flex-col ${
                index % 2 === 1 ? "md:flex-row-reverse" : "md:flex-row"
              } gap-8 md:gap-16 items-center group`}
            >
              <a
                href={project.url || "#"}
                target={project.url ? "_blank" : undefined}
                rel={project.url ? "noopener noreferrer" : undefined}
                className="w-full md:w-2/3 relative overflow-hidden bg-gray-100 aspect-[16/9] cursor-pointer rounded-none shadow-2xl block"
              >
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-black/30 transition-colors duration-500">
                  <div className="w-24 h-24 rounded-full border border-white/50 backdrop-blur-md flex items-center justify-center transition-all duration-500 group-hover:scale-110 shadow-2xl text-white group-hover:bg-white group-hover:text-black">
                    <Play className="ml-1" size={32} fill="currentColor" strokeWidth={1} />
                  </div>
                </div>
              </a>

              <div className="w-full md:w-1/3 space-y-4">
                <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-gray-400 mb-6">
                  <span>0{index + 1}</span>
                  <div className="h-px bg-gray-200 flex-1" />
                </div>
                <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase text-black leading-none">
                  {project.title}
                </h3>

                {project.role && (
                  <p className="text-xl font-serif italic text-gray-500 pb-4">
                    {project.role}
                  </p>
                )}

                <p className="text-gray-700 font-serif text-lg leading-relaxed pt-2 border-t border-gray-100">
                  {project.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
