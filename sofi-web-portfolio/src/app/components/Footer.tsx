import { motion } from "motion/react";
import { ArrowRight, Linkedin } from "lucide-react";

const socialLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sofia-falero-parra-060486322?utm_source=share_via&utm_content=profile&utm_medium=member_ios", Icon: Linkedin },
];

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
              href="mailto:sofiafalero10@gmail.com"
              className="inline-flex items-center gap-4 text-xl sm:text-2xl md:text-3xl font-bold border-b-2 border-black pb-2 hover:text-gray-500 hover:border-gray-500 transition-colors group"
            >
              sofiafalero10@gmail.com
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
              {socialLinks.map(({ label, href, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-14 h-14 bg-white rounded-full flex items-center justify-center hover:bg-black hover:text-white shadow-md transition-all duration-300"
                >
                  <Icon size={24} />
                </a>
              ))}
            </div>
            <div className="text-gray-500 text-sm md:text-right font-medium tracking-widest uppercase">
              <p>&copy; {new Date().getFullYear()} Sofía Falero.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
}
