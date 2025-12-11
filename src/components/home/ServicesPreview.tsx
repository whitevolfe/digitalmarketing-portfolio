import { motion } from "framer-motion";
import { ArrowRight, Megaphone, PenTool, TrendingUp, Video, BarChart3, Target } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

const services = [
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    description: "Strategic campaigns that drive engagement and conversions across all platforms.",
  },
  {
    icon: Target,
    title: "Paid Advertising",
    description: "High-ROI Facebook, Instagram, TikTok & Google Ads campaigns.",
  },
  {
    icon: PenTool,
    title: "Content Creation",
    description: "Scroll-stopping visuals and copy that resonates with your audience.",
  },
  {
    icon: Video,
    title: "Video Production",
    description: "Professional video editing and motion graphics for ads and social.",
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "Data-driven insights to optimize your marketing performance.",
  },
  {
    icon: TrendingUp,
    title: "Brand Strategy",
    description: "Comprehensive brand positioning and growth strategies.",
  },
];

export function ServicesPreview() {
  return (
    <section className="section-padding">
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">What I Do</span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6">
            Services That <span className="gradient-text">Drive Results</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            From strategy to execution, I offer comprehensive digital marketing solutions tailored to your brand's unique needs.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group bg-card border border-border rounded-2xl p-8 card-hover"
            >
              <div className="w-14 h-14 rounded-xl gradient-bg flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <service.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3">{service.title}</h3>
              <p className="text-muted-foreground mb-4">{service.description}</p>
              <Link
                to="/services"
                className="inline-flex items-center text-primary font-medium group-hover:gap-2 transition-all"
              >
                Learn More <ArrowRight className="ml-1 w-4 h-4" />
              </Link>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button size="lg" variant="hero-outline" asChild>
            <Link to="/services">
              View All Services <ArrowRight className="ml-2" size={20} />
            </Link>
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
