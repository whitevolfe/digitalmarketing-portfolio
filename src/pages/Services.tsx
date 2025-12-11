import { motion } from "framer-motion";
import { ServiceCard } from "@/components/ServiceCard";
import { 
  Megaphone, 
  PenTool, 
  Video, 
  TrendingUp, 
  Target, 
  BarChart3,
  Instagram,
  MessageCircle,
  Palette
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const services = [
  {
    icon: Megaphone,
    title: "Social Media Marketing",
    description: "Comprehensive social media strategies that build brand awareness, engage your audience, and drive conversions across all platforms.",
    price: "Starting at $1,500/mo",
    features: [
      "Platform strategy & planning",
      "Content calendar creation",
      "Community management",
      "Monthly analytics reports",
    ],
  },
  {
    icon: MessageCircle,
    title: "Social Media Management",
    description: "Full-service management of your social channels including content creation, posting, and audience engagement.",
    price: "Starting at $2,000/mo",
    features: [
      "Daily posting & scheduling",
      "Engagement & community management",
      "Hashtag research & optimization",
      "Competitor analysis",
    ],
  },
  {
    icon: Video,
    title: "Video Editing",
    description: "Professional video editing for ads, social content, and YouTube that captures attention and drives action.",
    price: "$200-500/video",
    features: [
      "Short-form video editing",
      "Motion graphics & effects",
      "Music & sound design",
      "Platform-optimized exports",
    ],
  },
  {
    icon: PenTool,
    title: "Content Creation",
    description: "Scroll-stopping visual content and copywriting that resonates with your target audience and drives engagement.",
    price: "Starting at $800/mo",
    features: [
      "Social media graphics",
      "Carousel designs",
      "Story templates",
      "Ad creative design",
    ],
  },
  {
    icon: Target,
    title: "Facebook Ads Management",
    description: "Data-driven Facebook & Instagram advertising campaigns that maximize your ROAS and scale profitably.",
    price: "15% of ad spend",
    features: [
      "Campaign strategy & setup",
      "Audience research & targeting",
      "A/B testing & optimization",
      "Conversion tracking setup",
    ],
  },
  {
    icon: Instagram,
    title: "Instagram Growth",
    description: "Organic growth strategies to increase your following, boost engagement, and build a loyal community.",
    price: "Starting at $1,000/mo",
    features: [
      "Content strategy",
      "Hashtag optimization",
      "Engagement automation",
      "Influencer outreach",
    ],
  },
  {
    icon: TrendingUp,
    title: "TikTok Promotion",
    description: "Viral TikTok strategies and paid campaigns that tap into trending content and reach Gen Z audiences.",
    price: "Starting at $1,200/mo",
    features: [
      "Trend identification",
      "Content ideation",
      "TikTok Ads management",
      "Creator partnerships",
    ],
  },
  {
    icon: Palette,
    title: "Brand Strategy",
    description: "Comprehensive brand positioning and strategy that differentiates you in the market and connects with your audience.",
    price: "Custom pricing",
    features: [
      "Brand audit & analysis",
      "Positioning strategy",
      "Visual identity guidelines",
      "Messaging framework",
    ],
  },
  {
    icon: BarChart3,
    title: "Analytics & Reporting",
    description: "In-depth analytics and custom reporting to track performance and make data-driven marketing decisions.",
    price: "Starting at $500/mo",
    features: [
      "Custom dashboard setup",
      "Monthly performance reports",
      "ROI tracking",
      "Actionable insights",
    ],
  },
];

const Services = () => {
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
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">Services</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              Marketing Solutions That <span className="gradient-text">Drive Results</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              From strategy to execution, I offer comprehensive digital marketing services tailored to help your brand grow and succeed in the digital landscape.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <ServiceCard key={service.title} {...service} delay={index * 0.1} />
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-16"
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">My Process</span>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mt-4">
              How I <span className="gradient-text">Work</span>
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Discovery", desc: "Understanding your brand, goals, and target audience" },
              { step: "02", title: "Strategy", desc: "Developing a customized marketing plan" },
              { step: "03", title: "Execution", desc: "Implementing campaigns with precision" },
              { step: "04", title: "Optimize", desc: "Continuous improvement based on data" },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-6xl font-bold gradient-text mb-4">{item.step}</div>
                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                <p className="text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding gradient-dark text-background">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-2xl mx-auto"
          >
            <h2 className="text-3xl sm:text-4xl font-bold mb-6">
              Ready to Get <span className="gradient-text">Started?</span>
            </h2>
            <p className="text-background/70 mb-8">
              Let's discuss your project and find the perfect solution for your marketing needs.
            </p>
            <Button size="xl" variant="gradient" asChild>
              <Link to="/contact">
                Get a Free Quote <ArrowRight className="ml-2" size={20} />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Services;
