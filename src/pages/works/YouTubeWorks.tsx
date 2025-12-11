import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Users, Eye, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { WorkGallery } from "@/components/WorkGallery";
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    title: "Tech Review Channel",
    client: "TechInsider",
    challenge: "Monetization and subscriber growth stalled at 50K",
    solution: "SEO optimization, thumbnail redesign, and content calendar strategy",
    results: {
      subscribers: "+150K",
      watchTime: "+300%",
      revenue: "$8K/mo",
    },
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=600&h=400&fit=crop",
  },
  {
    title: "Educational Content",
    client: "LearnWithUs",
    challenge: "Low engagement despite high-quality educational content",
    solution: "Shorts strategy, community engagement, and playlist optimization",
    results: {
      views: "10M+",
      subscribers: "+80K",
      retention: "65%",
    },
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop",
  },
];

const galleryItems = [
  {
    id: "1",
    title: "Product Review",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=400&fit=crop",
    category: "Tech",
    results: "500K Views",
    isVideo: true,
  },
  {
    id: "2",
    title: "Tutorial Video",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=400&fit=crop",
    category: "Education",
    results: "1M Views",
    isVideo: true,
  },
  {
    id: "3",
    title: "Brand Ad",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop",
    category: "Commercial",
    results: "2M Impressions",
    isVideo: true,
  },
  {
    id: "4",
    title: "YouTube Shorts",
    image: "https://images.unsplash.com/photo-1611162618071-b39a2ec055fb?w=400&h=400&fit=crop",
    category: "Short-form",
    results: "5M Views",
    isVideo: true,
  },
  {
    id: "5",
    title: "Documentary",
    image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=400&h=400&fit=crop",
    category: "Long-form",
    results: "70% Retention",
    isVideo: true,
  },
  {
    id: "6",
    title: "Podcast Clips",
    image: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=400&h=400&fit=crop",
    category: "Podcast",
    results: "+30K Subs",
    isVideo: true,
  },
];

const YouTubeWorks = () => {
  return (
    <main className="pt-20">
      {/* Hero */}
      <section className="section-padding pb-12">
        <div className="container-custom">
          <Link to="/works" className="inline-flex items-center text-muted-foreground hover:text-foreground mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Works
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-red-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold">YouTube Works</h1>
                <p className="text-muted-foreground">20+ successful channels managed</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-red-600/10">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Eye, value: "50M+", label: "Total Views" },
              { icon: Users, value: "300K+", label: "Subscribers Gained" },
              { icon: Clock, value: "5M+", label: "Watch Hours" },
              { icon: TrendingUp, value: "60%", label: "Avg. Retention" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-red-600" />
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies */}
      <section className="section-padding">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-12"
          >
            Case Studies
          </motion.h2>

          <div className="space-y-12">
            {caseStudies.map((study, index) => (
              <motion.div
                key={study.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="grid lg:grid-cols-2 gap-8 bg-card border border-border rounded-3xl overflow-hidden"
              >
                <div className="aspect-video lg:aspect-auto">
                  <img src={study.image} alt={study.title} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 lg:p-12 flex flex-col justify-center">
                  <span className="text-red-600 font-medium text-sm">{study.client}</span>
                  <h3 className="text-2xl font-bold mt-2 mb-4">{study.title}</h3>
                  
                  <div className="space-y-4 mb-6">
                    <div>
                      <span className="text-sm font-semibold text-muted-foreground">Challenge:</span>
                      <p className="text-foreground/80">{study.challenge}</p>
                    </div>
                    <div>
                      <span className="text-sm font-semibold text-muted-foreground">Solution:</span>
                      <p className="text-foreground/80">{study.solution}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-3 gap-4 pt-6 border-t border-border">
                    {Object.entries(study.results).map(([key, value]) => (
                      <div key={key} className="text-center">
                        <div className="text-2xl font-bold gradient-text">{value}</div>
                        <div className="text-xs text-muted-foreground uppercase">{key}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section-padding bg-secondary/30">
        <div className="container-custom">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl font-bold mb-12"
          >
            Video Gallery
          </motion.h2>

          <WorkGallery items={galleryItems} columns={3} />
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl font-bold mb-4">Ready to Grow Your Channel?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let's create a YouTube strategy that builds your audience and drives real growth.
            </p>
            <Button size="lg" variant="gradient" asChild>
              <Link to="/contact">Get Started</Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default YouTubeWorks;
