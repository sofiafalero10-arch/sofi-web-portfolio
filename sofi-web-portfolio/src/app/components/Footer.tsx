import { motion } from "motion/react";
import { ArrowRight, Twitter, Linkedin, Instagram } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-slate-100 text-black py-24 md:py-32 border-t border-gray-200" id="contact">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 uppercase leading-[0.85]">
              Let's create <br />
              <span className="text-gray-400 italic font-serif lowercase">together.</span>
            </h2>
            <p className="text-gray-700 font-serif text-xl max-w-md mb-10 leading-relaxed">
              Available for media production, editorial collaborations, and creative storytelling opportunities.
            </p>
            <a
              href="mailto:hello@sofiafalero.com"
              className="inline-flex items-center gap-4 text-2xl md:text-3xl font-bold border-b-2 border-black pb-2 hover:text-gray-500 hover:border-gray-500 transition-colors group"
            >
              hello@sofiafalero.com
              <ArrowRight className="group-hover:translate-x-3 transition-transform" size={28} />
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex flex-col justify-end md:items-end space-y-8"
          >
            <div className="flex gap-4">
              {[Instagram, Twitter, Linkedin].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-14 h-14 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white shadow-md transition-all duration-300"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
            <div className="text-gray-500 text-sm md:text-right font-medium tracking-widest uppercase mt-8">
              <p>Based in New York, working globally.</p>
              <p className="mt-4">&copy; {new Date().getFullYear()} Sofía Falero.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
