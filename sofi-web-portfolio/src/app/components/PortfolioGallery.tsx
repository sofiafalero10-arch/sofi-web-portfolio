import { motion } from "motion/react";
import Masonry, { ResponsiveMasonry } from "react-responsive-masonry";

export function PortfolioGallery() {
  const portfolioItems = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1660018322139-0e58555df00d?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      title: "Editorial Fashion",
      category: "Photography"
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      title: "Urban Spaces",
      category: "Documentary"
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1580744948109-b2da1320ac87?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      title: "Studio Light",
      category: "Portrait"
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1740564372453-38dc620bec36?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      title: "City Echoes",
      category: "Street Photography"
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1665043547526-a2b0c800d130?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      title: "Minimal Structures",
      category: "Architecture"
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1612544408664-5d919fe4d619?ixlib=rb-4.1.0&auto=format&fit=crop&w=800&q=80",
      title: "Color Theory",
      category: "Editorial"
    }
  ];

  return (
    <section id="photography" className="py-24 md:py-32 bg-white text-black relative">
      {/* Soft blurred background elements */}
      <div className="absolute top-[30%] left-[5%] w-[40vw] h-[40vw] rounded-full blur-[120px] bg-slate-50 pointer-events-none" />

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
            Photography <br className="md:hidden" />
            <span className="font-serif italic font-light text-gray-400 lowercase">Gallery</span>
          </h2>
          <p className="text-gray-700 font-serif text-lg max-w-2xl mx-auto mt-6">
            A curated collection of visual projects ranging from university assignments to professional editorial photography.
          </p>
        </motion.div>

        <ResponsiveMasonry columnsCountBreakPoints={{ 350: 1, 750: 2, 900: 3 }}>
          <Masonry gutter="1.5rem">
            {portfolioItems.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative overflow-hidden cursor-pointer bg-gray-100 shadow-md hover:shadow-2xl transition-shadow duration-500"
              >
                <div className="overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-auto object-cover filter grayscale contrast-125 transition-transform duration-1000 group-hover:scale-105"
                  />
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-white/95 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8 md:p-10 border border-black/5">
                  <span className="text-xs uppercase tracking-[0.2em] text-gray-500 mb-3 font-bold">
                    {item.category}
                  </span>
                  <h3 className="text-3xl font-bold text-black tracking-tighter uppercase leading-none">
                    {item.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </Masonry>
        </ResponsiveMasonry>
      </div>
    </section>
  );
}
