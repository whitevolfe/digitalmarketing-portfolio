import { motion } from "framer-motion";
import { SkillCard } from "@/components/SkillCard";
import { 
  BarChart3, 
  Facebook, 
  Instagram, 
  Youtube, 
  PenTool, 
  Search, 
  Target, 
  Palette,
  Code,
  Video,
  Smartphone,
  TrendingUp
} from "lucide-react";

const marketingSkills = [
  { name: "Facebook Ads", level: 95, icon: Facebook },
  { name: "Instagram Marketing", level: 92, icon: Instagram },
  { name: "TikTok Ads", level: 88, icon: Smartphone },
  { name: "Google Ads", level: 85, icon: Target },
  { name: "SEO Optimization", level: 82, icon: Search },
  { name: "Social Media Management", level: 94, icon: TrendingUp },
  { name: "Content Strategy", level: 90, icon: PenTool },
  { name: "YouTube Marketing", level: 78, icon: Youtube },
];

const tools = [
  { name: "Meta Ads Manager", icon: Facebook },
  { name: "Google Analytics", icon: BarChart3 },
  { name: "Canva Pro", icon: Palette },
  { name: "WordPress", icon: Code },
  { name: "Shopify", icon: Target },
  { name: "CapCut", icon: Video },
  { name: "Premiere Pro", icon: Video },
  { name: "Buffer", icon: Smartphone },
];

const certifications = [
  {
    name: "Meta Blueprint Certification",
    issuer: "Meta",
    year: "2023",
    badge: "🏆",
  },
  {
    name: "Google Ads Certification",
    issuer: "Google",
    year: "2023",
    badge: "🎯",
  },
  {
    name: "HubSpot Content Marketing",
    issuer: "HubSpot",
    year: "2022",
    badge: "📚",
  },
  {
    name: "Google Analytics Certified",
    issuer: "Google",
    year: "2022",
    badge: "📊",
  },
];

const Skills = () => {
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
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">My Skills</span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6">
              Tools & <span className="gradient-text">Expertise</span>
            </h1>
            <p className="text-muted-foreground text-lg">
              A comprehensive toolkit of digital marketing skills and platforms I use to deliver exceptional results for my clients.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Digital Marketing Skills */}
      <section className="section-padding pt-0">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">Digital Marketing Skills</h2>
            <p className="text-muted-foreground">Core competencies in performance marketing and social media.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {marketingSkills.map((skill, index) => (
              <SkillCard key={skill.name} {...skill} delay={index * 0.05} />
            ))}
          </div>
        </div>
      </section>

      {/* Tools I Use */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">Tools I Use</h2>
            <p className="text-muted-foreground">Industry-leading platforms and software for maximum efficiency.</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <motion.div
                key={tool.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-card border border-border rounded-xl p-6 text-center group hover:border-primary/50 transition-colors"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-secondary flex items-center justify-center group-hover:gradient-bg transition-all duration-300">
                  <tool.icon className="w-7 h-7 text-foreground group-hover:text-primary-foreground transition-colors" />
                </div>
                <span className="font-medium">{tool.name}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-2xl mx-auto mb-12"
          >
            <h2 className="text-2xl sm:text-3xl font-bold mb-2">Certifications</h2>
            <p className="text-muted-foreground">Professional certifications validating my expertise.</p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-2xl p-6 text-center card-hover"
              >
                <div className="text-5xl mb-4">{cert.badge}</div>
                <h3 className="font-bold mb-1">{cert.name}</h3>
                <p className="text-sm text-muted-foreground">{cert.issuer}</p>
                <p className="text-sm text-primary font-medium mt-2">{cert.year}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Skill Stats */}
      <section className="section-padding gradient-dark text-background">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { value: "500+", label: "Ad Campaigns Launched" },
              { value: "$5M+", label: "Ad Budget Managed" },
              { value: "150+", label: "Happy Clients" },
              { value: "50M+", label: "People Reached" },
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

export default Skills;
