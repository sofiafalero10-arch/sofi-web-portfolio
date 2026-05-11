import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-white text-black">
      {/* Light Gradients / Blurred Backgrounds */}
      <div className="absolute inset-0 z-0 opacity-80 overflow-hidden">
        <motion.div
          animate={{
            y: [0, -40, 0],
            x: [0, 30, 0],
            rotate: [0, 15, 0],
          }}
          transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] md:w-[35vw] md:h-[35vw] rounded-full blur-[100px] bg-slate-100/80"
        />
        <motion.div
          animate={{
            y: [0, 50, 0],
            x: [0, -40, 0],
            rotate: [0, -15, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60vw] h-[60vw] md:w-[40vw] md:h-[40vw] rounded-full blur-[120px] bg-gray-200/60"
        />
      </div>

      {/* Floating 3D/Media Elements */}
      <motion.div
        animate={{ y: [-10, 10, -10], rotate: [0, 8, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[40%] left-[15%] w-20 h-20 md:w-32 md:h-32 z-0 opacity-40 mix-blend-multiply drop-shadow-lg hidden md:block"
      >
        <img
          src="https://images.unsplash.com/photo-1707386264728-0e9feb83da19?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80"
          alt="3D Microphone"
          className="w-full h-full object-cover rounded-full filter grayscale opacity-60"
        />
      </motion.div>

      <motion.div
        animate={{ x: [-15, 15, -15], rotate: [-10, 10, -10] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-[30%] right-[15%] w-28 h-28 md:w-40 md:h-40 z-0 opacity-40 mix-blend-multiply drop-shadow-lg hidden lg:block"
      >
        <img
          src="https://images.unsplash.com/photo-1765046255517-412341954c4c?ixlib=rb-4.1.0&auto=format&fit=crop&w=600&q=80"
          alt="3D Sound Wave"
          className="w-full h-full object-cover rounded-3xl filter grayscale opacity-50"
        />
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-6 md:px-12 relative z-10 flex flex-col items-center text-center mt-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="mb-8 mt-6"
        >
          <h2 className="text-xl md:text-3xl font-serif italic tracking-tight text-gray-700">
            Creative Communicator
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4 }}
          className="mb-12"
        >
          <span className="uppercase tracking-[0.3em] text-xs font-bold text-black border border-black/20 px-8 py-3 rounded-full bg-white/50 backdrop-blur-sm shadow-sm hover:bg-black hover:text-white transition-colors duration-500 cursor-default">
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
            className="group relative inline-flex items-center justify-center border-b-2 border-black pb-2 hover:text-gray-500 hover:border-gray-500 transition-colors duration-300"
          >
            <span className="text-sm uppercase tracking-widest font-bold">
              Explore My Work
            </span>
          </a>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-black z-10"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-semibold text-gray-500">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ArrowDown size={18} className="opacity-70" />
        </motion.div>
      </motion.div>

      {/* Light Noise Overlay */}
      <div 
        className="pointer-events-none absolute inset-0 z-50 opacity-[0.02] mix-blend-multiply" 
        style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.85%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }}
      ></div>
    </section>
  );
}