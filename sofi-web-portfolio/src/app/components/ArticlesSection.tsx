import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

export function ArticlesSection() {
  const articles = [
    {
      id: 1,
      title: "The Evolution of Digital Storytelling",
      excerpt: "Examining how multimedia integration changes the way we consume editorial content.",
      date: "Oct 12, 2025",
      image: "https://images.unsplash.com/photo-1499750310107-5fef28a66643?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      readTime: "5 min read"
    },
    {
      id: 2,
      title: "Visual Hierarchy in Brand Identity",
      excerpt: "Why what you don't show is just as important as what you do in modern design.",
      date: "Sep 28, 2025",
      image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      readTime: "4 min read"
    },
    {
      id: 3,
      title: "Ethics in Documentary Photography",
      excerpt: "A critical essay on representation and truth in capturing vulnerable moments.",
      date: "Aug 15, 2025",
      image: "https://images.unsplash.com/photo-1455390582262-044cdead27d8?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      readTime: "7 min read"
    }
  ];

  return (
    <section id="articles" className="py-24 md:py-32 bg-slate-50 text-black border-y border-gray-100 relative overflow-hidden">
      {/* Soft blurred background elements */}
      <div className="absolute top-[10%] left-[-10%] w-[30vw] h-[30vw] rounded-full blur-[100px] bg-white pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8 border-b border-black/10 pb-12"
        >
          <div>
            <span className="uppercase tracking-[0.2em] text-xs font-bold text-gray-500 mb-4 block">Portfolio</span>
            <h2 className="text-4xl md:text-5xl lg:text-7xl font-bold tracking-tighter uppercase mb-4 leading-[0.85]">
              Articles & <span className="font-serif italic font-light text-gray-400 lowercase">Writing</span>
            </h2>
            <p className="text-gray-700 font-serif text-lg max-w-xl">
              Editorial section displaying written articles and media analysis.
            </p>
          </div>
          <a
            href="#"
            className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-black hover:text-gray-600 transition-colors group border border-black rounded-full px-8 py-3 hover:bg-black hover:text-white"
          >
            Read all articles
            <ArrowRight className="group-hover:translate-x-1 transition-transform" size={16} />
          </a>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {articles.map((article, index) => (
            <motion.article
              key={article.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group cursor-pointer flex flex-col h-full bg-white shadow-md hover:shadow-2xl transition-all duration-500 overflow-hidden border border-gray-100"
            >
              <div className="overflow-hidden aspect-[4/3] bg-gray-100 relative">
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-full h-full object-cover filter grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105"
                />
              </div>
              <div className="p-8 md:p-10 flex flex-col flex-grow">
                <div className="flex items-center gap-3 text-xs font-bold uppercase tracking-widest text-gray-400 mb-6 border-b border-gray-100 pb-4">
                  <span>{article.date}</span>
                  <span className="w-1 h-1 rounded-full bg-gray-300" />
                  <span className="text-black">{article.readTime}</span>
                </div>
                <h3 className="text-3xl font-bold tracking-tighter uppercase mb-4 text-black group-hover:text-gray-500 transition-colors leading-none">
                  {article.title}
                </h3>
                <p className="text-gray-700 font-serif text-lg mb-8 flex-grow leading-relaxed">
                  {article.excerpt}
                </p>
                <div className="mt-auto pt-6 border-t border-gray-100">
                  <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-black group-hover:text-gray-500 transition-colors">
                    Read article
                    <ArrowRight className="group-hover:translate-x-1 transition-transform" size={14} />
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
