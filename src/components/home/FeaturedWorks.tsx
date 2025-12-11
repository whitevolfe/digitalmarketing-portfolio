import { motion } from "framer-motion";
import { ArrowRight, ExternalLink, TrendingUp } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const works = [
  {
    title: "E-commerce Fashion Brand",
    category: "Facebook Ads",
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
    results: "320% ROAS",
    description: "Scaled monthly revenue from $50K to $500K through strategic Facebook advertising.",
  },
  {
    title: "Tech Startup Launch",
    category: "Instagram Campaign",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
    results: "2M+ Reach",
    description: "Viral launch campaign that generated 50K followers in the first month.",
  },
  {
    title: "Restaurant Chain",
    category: "TikTok Marketing",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
    results: "5M Views",
    description: "Created viral TikTok content strategy resulting in 40% increase in foot traffic.",
  },
];

export function FeaturedWorks() {
  return (
    <section className="section-padding bg-secondary/30">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-6 mb-12"
        >
          <div>
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Portfolio</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
              Featured <span className="gradient-text">Works</span>
            </h2>
          </div>
          <Button variant="hero-outline" asChild>
            <Link to="/works">
              View All <ArrowRight className="ml-2" size={18} />
            </Link>
          </Button>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {works.map((work, index) => (
            <motion.div
              key={work.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card rounded-2xl overflow-hidden border border-border card-hover"
            >
              <div className="relative overflow-hidden aspect-video">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                  <div className="flex items-center gap-2 text-background">
                    <TrendingUp size={20} />
                    <span className="font-bold">{work.results}</span>
                  </div>
                </div>
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full font-medium">
                    {work.category}
                  </span>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2 group-hover:text-primary transition-colors">
                  {work.title}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">{work.description}</p>
                <Link
                  to="/works"
                  className="inline-flex items-center text-primary font-medium text-sm hover:gap-2 transition-all"
                >
                  View Case Study <ExternalLink className="ml-1 w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
