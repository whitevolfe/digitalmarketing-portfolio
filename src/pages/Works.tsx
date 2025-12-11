import { motion } from "framer-motion";
import { ArrowRight, Facebook, Instagram, Youtube } from "lucide-react";
import { Link } from "react-router-dom";

const categories = [
  {
    name: "Facebook",
    path: "/works/facebook",
    icon: Facebook,
    color: "from-blue-600 to-blue-400",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=600&h=400&fit=crop",
    stats: "50+ Campaigns",
  },
  {
    name: "Instagram",
    path: "/works/instagram",
    icon: Instagram,
    color: "from-pink-600 via-purple-600 to-orange-400",
    image: "https://images.unsplash.com/photo-1611262588024-d12430b98920?w=600&h=400&fit=crop",
    stats: "40+ Campaigns",
  },
  {
    name: "TikTok",
    path: "/works/tiktok",
    icon: () => (
      <svg viewBox="0 0 24 24" className="w-12 h-12" fill="currentColor">
        <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
      </svg>
    ),
    color: "from-pink-500 to-cyan-400",
    image: "https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=600&h=400&fit=crop",
    stats: "30+ Campaigns",
  },
  {
    name: "YouTube",
    path: "/works/youtube",
    icon: Youtube,
    color: "from-red-600 to-red-400",
    image: "https://images.unsplash.com/photo-1611162616475-46b635cb6868?w=600&h=400&fit=crop",
    stats: "20+ Campaigns",
  },
];

const Works = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Portfolio</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              My <span className="gradient-text">Works</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              Explore my portfolio of successful campaigns across different platforms. Each project showcases real results and proven strategies.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Category Cards */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link to={category.path} className="group block">
                  <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
                    <img
                      src={category.image}
                      alt={`${category.name} Works`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className={`absolute inset-0 bg-gradient-to-t ${category.color} opacity-80 group-hover:opacity-90 transition-opacity`} />
                    
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-white p-8">
                      <category.icon className="w-16 h-16 mb-4 group-hover:scale-110 transition-transform" />
                      <h2 className="text-3xl sm:text-4xl font-bold mb-2">{category.name} Works</h2>
                      <p className="text-white/80 mb-6">{category.stats}</p>
                      <div className="flex items-center gap-2 font-medium group-hover:gap-4 transition-all">
                        View Projects <ArrowRight className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding gradient-dark text-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "150+", label: "Total Projects" },
              { value: "500%", label: "Average ROAS" },
              { value: "100M+", label: "Impressions" },
              { value: "80+", label: "Happy Clients" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-4xl sm:text-5xl font-bold gradient-text mb-2">{stat.value}</div>
                <div className="text-background/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Works;
