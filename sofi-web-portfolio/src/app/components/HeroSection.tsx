import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-black text-white">
      
      {/* VIDEO DE FONDO */}
      <div className="absolute inset-0 z-0">
        <iframe
          src="https://www.youtube.com/embed/aXOJiggX0TI?autoplay=1&mute=1&loop=1&playlist=aXOJiggX0TI&controls=0&showinfo=0&rel=0&modestbranding=1"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{
            width: "100vw",
            height: "56.25vw",
            minHeight: "100vh",
            minWidth: "177.78vh",
            border: "none",
            pointerEvents: "none",
          }}
          allow="autoplay; loop"
          frameBorder="0"
        />
        {/* Overlay oscuro sobre el video */}
        <div className="absolute inset-0 bg-black/50 z-10" />
      </div>

      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col items-center text-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 mt-6"
        >
          <h2 className="text-xl md:text-3xl font-serif italic tracking-tight text-white">
            Creative Communicator
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-12"
        >
          <span className="uppercase tracking-[0.3em] text-xs font-bold text-white border border-white/40 px-8 py-3 rounded-full bg-white/10 backdrop-blur-sm shadow-sm hover:bg-white hover:text-black transition-colors duration-500 cursor-default">
            Storytelling · Media · Visual Narratives
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
        >
          <a
            href="#portfolio"
            className="group relative inline-flex items-center justify-center border-b-2 border-white pb-2 hover:text-gray-300 hover:border-gray-300 transition-colors duration-300"
          >
            <span className="text-sm uppercase tracking-widest font-bold text-white">
              Explore My Work
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-white z-20"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gray-300">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={18} className="opacity-70" />
        </motion.div>
      </motion.div>

    </section>
  );
}
