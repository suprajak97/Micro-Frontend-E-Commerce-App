import { motion } from 'motion/react';
import { Cpu, Users, Mail, MapPin, Phone, Rocket, Shield, Zap } from 'lucide-react';

const stats = [
  { label: 'Active Users', value: '50K+' },
  { label: 'Products Sold', value: '1.2M' },
  { label: 'Global Partners', value: '200+' },
  { label: 'Team Members', value: '45' },
];

const techStack = [
  { name: 'React 19', icon: <Cpu className="w-5 h-5" />, desc: 'Powering the UI with the latest concurrent features.' },
  { name: 'Tailwind CSS', icon: <Zap className="w-5 h-5" />, desc: 'Utility-first styling for rapid, consistent design.' },
  { name: 'Motion', icon: <Rocket className="w-5 h-5" />, desc: 'Fluid, hardware-accelerated animations.' },
  { name: 'TypeScript', icon: <Shield className="w-5 h-5" />, desc: 'Type-safe development for enterprise scalability.' },
];

const team = [
  { name: 'Alex Rivera', role: 'Founder & CEO', image: 'https://picsum.photos/seed/alex/400/400' },
  { name: 'Sarah Chen', role: 'CTO', image: 'https://picsum.photos/seed/sarah/400/400' },
  { name: 'Marcus Thorne', role: 'Head of Design', image: 'https://picsum.photos/seed/marcus/400/400' },
  { name: 'Elena Vance', role: 'Lead Architect', image: 'https://picsum.photos/seed/elena/400/400' },
];

export default function AboutApp() {
  return (
    <div className="bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Hero Section */}
      <section className="relative py-24 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-7xl font-extrabold tracking-tight text-gray-900 dark:text-white mb-8"
            >
              Redefining the <span className="text-gray-400 dark:text-zinc-600 italic">Future</span> of Commerce.
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-xl text-gray-600 dark:text-zinc-400 leading-relaxed"
            >
              Nexus was founded on a simple premise: e-commerce shouldn't be a monolith. 
              We build modular, lightning-fast shopping experiences that adapt to the 
              needs of modern consumers and developers alike.
            </motion.p>
          </div>
        </div>
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-gray-50 dark:bg-zinc-900 rounded-full blur-3xl -z-0" />
      </section>

      {/* Stats Grid */}
      <section className="py-12 border-y border-gray-100 dark:border-zinc-800 bg-gray-50/50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <p className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</p>
                <p className="text-xs font-bold text-gray-400 dark:text-zinc-500 uppercase tracking-widest">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Our Technology Stack</h2>
              <p className="text-gray-600 dark:text-zinc-400 mb-12 leading-relaxed">
                We leverage the most advanced tools in the web ecosystem to ensure 
                Nexus remains performant, secure, and infinitely scalable. Our 
                architecture is built for speed and developer happiness.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {techStack.map((tech, i) => (
                  <div key={i} className="p-6 bg-white dark:bg-zinc-900 rounded-2xl border border-gray-100 dark:border-zinc-800 shadow-sm hover:shadow-md transition-shadow">
                    <div className="w-10 h-10 bg-black dark:bg-white rounded-xl flex items-center justify-center text-white dark:text-black mb-4">
                      {tech.icon}
                    </div>
                    <h3 className="font-bold text-gray-900 dark:text-white mb-2">{tech.name}</h3>
                    <p className="text-sm text-gray-500 dark:text-zinc-500">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gray-900 dark:bg-zinc-800 rounded-[40px] overflow-hidden shadow-2xl">
                <img 
                  src="https://picsum.photos/seed/tech/800/800" 
                  alt="Technology" 
                  className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 flex items-center justify-center p-12">
                  <div className="text-white text-center">
                    <div className="text-6xl font-black mb-4 tracking-tighter">MODULAR</div>
                    <div className="text-xl font-light tracking-widest uppercase">By Design</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gray-50 dark:bg-zinc-900/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">Meet the Visionaries</h2>
            <p className="text-gray-600 dark:text-zinc-400 max-w-2xl mx-auto">
              A diverse team of engineers, designers, and strategists working 
              together to build the next generation of digital commerce.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -8 }}
                className="bg-white dark:bg-zinc-900 p-4 rounded-3xl border border-gray-100 dark:border-zinc-800 shadow-sm"
              >
                <div className="aspect-square rounded-2xl overflow-hidden mb-6">
                  <img 
                    src={member.image} 
                    alt={member.name} 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">{member.name}</h3>
                <p className="text-sm text-gray-500 dark:text-zinc-500">{member.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-black dark:bg-zinc-900 rounded-[40px] p-8 md:p-16 text-white grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Get in Touch</h2>
              <p className="text-gray-400 dark:text-zinc-500 mb-12 text-lg">
                Have questions about our platform or interested in a partnership? 
                Our team is ready to help you scale your business.
              </p>
              <div className="space-y-6">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/10 dark:bg-zinc-800 rounded-2xl flex items-center justify-center">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Email Us</p>
                    <p className="text-lg">hello@nexus-commerce.com</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/10 dark:bg-zinc-800 rounded-2xl flex items-center justify-center">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Call Us</p>
                    <p className="text-lg">+1 (555) 000-NEXUS</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-white/10 dark:bg-zinc-800 rounded-2xl flex items-center justify-center">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest">Visit Us</p>
                    <p className="text-lg">101 Silicon Valley Way, CA</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/5 dark:bg-zinc-800/50 rounded-3xl p-8 border border-white/10 dark:border-zinc-800">
              <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input 
                    type="text" 
                    placeholder="First Name" 
                    className="w-full bg-white/10 dark:bg-zinc-900 border border-white/10 dark:border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/20"
                  />
                  <input 
                    type="text" 
                    placeholder="Last Name" 
                    className="w-full bg-white/10 dark:bg-zinc-900 border border-white/10 dark:border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/20"
                  />
                </div>
                <input 
                  type="email" 
                  placeholder="Email Address" 
                  className="w-full bg-white/10 dark:bg-zinc-900 border border-white/10 dark:border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/20"
                />
                <textarea 
                  placeholder="Your Message" 
                  rows={4}
                  className="w-full bg-white/10 dark:bg-zinc-900 border border-white/10 dark:border-zinc-800 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-white/20"
                ></textarea>
                <button className="w-full py-4 bg-white dark:bg-zinc-100 text-black rounded-xl font-bold hover:bg-gray-200 dark:hover:bg-white transition-colors">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
