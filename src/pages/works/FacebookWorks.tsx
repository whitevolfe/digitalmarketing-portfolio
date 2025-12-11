import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Users, Eye, DollarSign } from "lucide-react";
import { Link } from "react-router-dom";
import { WorkGallery } from "@/components/WorkGallery";
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    title: "E-commerce Fashion Brand",
    client: "Fashion Forward",
    challenge: "Low ROAS of 150% and struggling to scale beyond $10K monthly spend",
    solution: "Implemented dynamic product ads, lookalike audiences, and funnel-based targeting",
    results: {
      roas: "520%",
      revenue: "$500K/month",
      cac: "-40%",
    },
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
  },
  {
    title: "SaaS Startup Launch",
    client: "TechFlow",
    challenge: "New product launch with zero brand awareness and limited budget",
    solution: "Lead generation campaigns with compelling video ads and retargeting",
    results: {
      leads: "2,500+",
      cpl: "$8.50",
      signups: "800+",
    },
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
  },
];

const galleryItems = [
  {
    id: "1",
    title: "Carousel Ad - Fashion",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=400&fit=crop",
    category: "E-commerce",
    results: "320% ROAS",
  },
  {
    id: "2",
    title: "Video Ad - Tech",
    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400&h=400&fit=crop",
    category: "SaaS",
    results: "2.5x CTR",
    isVideo: true,
  },
  {
    id: "3",
    title: "Lead Gen Campaign",
    image: "https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=400&fit=crop",
    category: "B2B",
    results: "$5 CPL",
  },
  {
    id: "4",
    title: "Retargeting Campaign",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=400&fit=crop",
    category: "E-commerce",
    results: "8x ROAS",
  },
  {
    id: "5",
    title: "Brand Awareness",
    image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?w=400&h=400&fit=crop",
    category: "Startup",
    results: "5M Reach",
  },
  {
    id: "6",
    title: "Dynamic Ads",
    image: "https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?w=400&h=400&fit=crop",
    category: "Retail",
    results: "420% ROAS",
  },
];

const FacebookWorks = () => {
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
              <div className="w-16 h-16 rounded-2xl bg-blue-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold">Facebook Works</h1>
                <p className="text-muted-foreground">50+ successful campaigns delivered</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-blue-600/10">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: TrendingUp, value: "450%", label: "Avg. ROAS" },
              { icon: Users, value: "2M+", label: "Leads Generated" },
              { icon: Eye, value: "100M+", label: "Impressions" },
              { icon: DollarSign, value: "$3M+", label: "Revenue Generated" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-blue-600" />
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
                  <span className="text-primary font-medium text-sm">{study.client}</span>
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
            Campaign Gallery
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
            <h2 className="text-3xl font-bold mb-4">Want Results Like These?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let's create a Facebook advertising strategy that drives real results for your business.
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

export default FacebookWorks;
