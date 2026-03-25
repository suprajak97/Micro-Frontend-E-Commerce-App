import { useEffect, useState, ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Laptop, Gem, Shirt, Watch, ArrowRight, ShoppingBag } from 'lucide-react';

interface Category {
  name: string;
  icon: ReactNode;
  description: string;
  image: string;
  color: string;
}

const categoryMeta: Record<string, Partial<Category>> = {
  "electronics": {
    icon: <Laptop className="w-6 h-6" />,
    description: "High-performance gadgets, professional gear, and the latest tech innovations.",
    image: "https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800",
    color: "bg-blue-500"
  },
  "jewelery": {
    icon: <Gem className="w-6 h-6" />,
    description: "Elegant accessories, fine metals, and timeless pieces for every occasion.",
    image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?auto=format&fit=crop&q=80&w=800",
    color: "bg-purple-500"
  },
  "men's clothing": {
    icon: <Shirt className="w-6 h-6" />,
    description: "Modern essentials, tailored fits, and versatile styles for the contemporary man.",
    image: "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&q=80&w=800",
    color: "bg-orange-500"
  },
  "women's clothing": {
    icon: <Watch className="w-6 h-6" />,
    description: "Chic designs, premium fabrics, and trend-setting collections for women.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=800",
    color: "bg-pink-500"
  }
};

export default function CategoriesApp() {
  const [categories, setCategories] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://fakestoreapi.com/products/categories')
      .then(res => res.json())
      .then(data => {
        setCategories(data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed to fetch categories:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="h-64 bg-gray-100 dark:bg-zinc-900 animate-pulse rounded-[32px]" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24">
      <div className="max-w-3xl mb-16">
        <motion.h1 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-4xl md:text-6xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-6"
        >
          Explore Our <span className="text-gray-400 dark:text-zinc-600 italic">Collections</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="text-lg text-gray-600 dark:text-zinc-400 leading-relaxed"
        >
          Discover a curated selection of products across our diverse categories. 
          From cutting-edge electronics to timeless jewelry, we have everything you need.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {categories.map((cat, i) => {
          const meta = categoryMeta[cat] || {
            icon: <ShoppingBag className="w-6 h-6" />,
            description: "Browse our extensive collection of high-quality products.",
            image: "https://picsum.photos/seed/" + cat + "/800/600",
            color: "bg-gray-500"
          };

          return (
            <motion.div
              key={cat}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8 }}
              className="group relative overflow-hidden rounded-[40px] bg-white dark:bg-zinc-900 border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
              <div className="aspect-[16/9] relative overflow-hidden">
                <img 
                  src={meta.image} 
                  alt={cat} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                
                <div className="absolute bottom-8 left-8 right-8 text-white">
                  <div className="flex items-center space-x-3 mb-2">
                    <div className={`w-10 h-10 ${meta.color} rounded-xl flex items-center justify-center shadow-lg`}>
                      {meta.icon}
                    </div>
                    <h2 className="text-2xl font-bold capitalize tracking-tight">{cat}</h2>
                  </div>
                </div>
              </div>

              <div className="p-8">
                <p className="text-gray-600 dark:text-zinc-400 mb-8 leading-relaxed">
                  {meta.description}
                </p>
                
                <Link 
                  to={`/?category=${cat}`}
                  className="inline-flex items-center space-x-2 text-sm font-bold text-gray-900 dark:text-white group/link"
                >
                  <span>Browse Products</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                </Link>
              </div>

              {/* Decorative element */}
              <div className={`absolute top-4 right-4 w-2 h-2 rounded-full ${meta.color} opacity-0 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          );
        })}
      </div>

      {/* Newsletter/CTA */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="mt-24 bg-gray-50 dark:bg-zinc-900/50 rounded-[40px] p-8 md:p-16 text-center border border-gray-100 dark:border-zinc-800"
      >
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Can't find what you're looking for?</h2>
        <p className="text-gray-600 dark:text-zinc-400 mb-8 max-w-2xl mx-auto">
          Our inventory is constantly expanding. Sign up for our newsletter to be the first 
          to know about new arrivals and exclusive collections.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full bg-white dark:bg-zinc-950 border border-gray-200 dark:border-zinc-800 rounded-2xl px-6 py-4 focus:outline-none focus:ring-2 focus:ring-black/5 dark:focus:ring-white/5"
          />
          <button className="w-full sm:w-auto px-8 py-4 bg-black dark:bg-white text-white dark:text-black rounded-2xl font-bold hover:bg-gray-800 dark:hover:bg-zinc-200 transition-colors whitespace-nowrap">
            Join Now
          </button>
        </div>
      </motion.section>
    </div>
  );
}
