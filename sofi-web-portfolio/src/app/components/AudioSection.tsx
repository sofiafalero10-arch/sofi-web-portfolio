import { motion } from "motion/react";
import { Mic, Headphones, Waveform } from "lucide-react";

export function AudioSection() {
  const podcasts = [
    {
      id: 1,
      title: "Voices Unheard",
      role: "Sound Design & Post",
      episodes: 12,
      thumbnail: "https://images.unsplash.com/photo-1616163611196-dab5426a745d?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      description: "An investigative audiovisual podcast series on underground arts."
    },
    {
      id: 2,
      title: "The Creative Mind",
      role: "Host & Producer",
      episodes: 24,
      thumbnail: "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      description: "Weekly conversations with top creatives, exploring their artistic processes and inspirations."
    }
  ];

  return (
    <section id="audio" className="py-24 md:py-32 bg-slate-50 text-black relative overflow-hidden border-y border-gray-100">
      {/* Soft blurred background elements */}
      <div className="absolute top-[10%] right-[10%] w-[30vw] h-[30vw] rounded-full blur-[100px] bg-white pointer-events-none" />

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
            Audio & <br className="md:hidden" />
            <span className="font-serif italic font-light text-gray-400 lowercase">Podcast</span>
          </h2>
          <p className="text-gray-700 font-serif text-lg max-w-2xl mx-auto mt-6">
            Sound design, podcast episodes, and immersive audio storytelling.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
          {podcasts.map((podcast, index) => (
            <motion.div
              key={podcast.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative overflow-hidden aspect-[4/3] rounded-none shadow-2xl bg-gray-200 cursor-pointer">
                <img
                  src={podcast.thumbnail}
                  alt={podcast.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-0 left-0 p-8 md:p-12 w-full text-white">
                  <div className="flex items-center gap-4 text-xs font-mono uppercase tracking-widest text-white/70 mb-4">
                    <span className="flex items-center gap-2"><Mic size={14} /> Episode</span>
                    <div className="h-px bg-white/20 flex-1" />
                    <span>{podcast.episodes} EP</span>
                  </div>
                  <h3 className="text-3xl md:text-5xl font-bold tracking-tighter uppercase mb-2 leading-none">
                    {podcast.title}
                  </h3>
                  <p className="text-xl font-serif italic text-white/80 mb-6 pb-4 border-b border-white/10">
                    {podcast.role}
                  </p>
                  <p className="text-white/90 font-serif text-lg leading-relaxed max-w-sm drop-shadow-md">
                    {podcast.description}
                  </p>
                </div>

                <div className="absolute top-6 right-6 w-12 h-12 bg-white rounded-full flex items-center justify-center text-black opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-xl scale-90 group-hover:scale-100">
                  <Headphones size={20} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
