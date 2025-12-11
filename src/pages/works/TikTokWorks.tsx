import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Users, Eye, Play } from "lucide-react";
import { Link } from "react-router-dom";
import { WorkGallery } from "@/components/WorkGallery";
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    title: "Viral Food Challenge",
    client: "SnackBrand Co",
    challenge: "Launch new snack product to Gen Z audience with limited budget",
    solution: "Creator partnerships, branded hashtag challenge, and duet campaigns",
    results: {
      views: "25M+",
      ugc: "10K+",
      sales: "+300%",
    },
    image: "https://images.unsplash.com/photo-1596558450268-9c27524ba856?w=600&h=400&fit=crop",
  },
  {
    title: "Fashion Brand Explosion",
    client: "StreetStyle",
    challenge: "Compete with established brands in saturated fashion market",
    solution: "Trend-jacking, behind-the-scenes content, and micro-influencer army",
    results: {
      followers: "+200K",
      engagement: "12%",
      revenue: "$500K",
    },
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&h=400&fit=crop",
  },
];

const galleryItems = [
  {
    id: "1",
    title: "Dance Challenge",
    image: "https://images.unsplash.com/photo-1547153760-18fc86324498?w=400&h=400&fit=crop",
    category: "Entertainment",
    results: "15M Views",
    isVideo: true,
  },
  {
    id: "2",
    title: "Product Demo",
    image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400&h=400&fit=crop",
    category: "E-commerce",
    results: "5M Views",
    isVideo: true,
  },
  {
    id: "3",
    title: "Duet Campaign",
    image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=400&h=400&fit=crop",
    category: "Brand",
    results: "8K UGC",
  },
  {
    id: "4",
    title: "Trend Video",
    image: "https://images.unsplash.com/photo-1593697821094-53ed19153f10?w=400&h=400&fit=crop",
    category: "Fashion",
    results: "2M Views",
    isVideo: true,
  },
  {
    id: "5",
    title: "Behind Scenes",
    image: "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=400&h=400&fit=crop",
    category: "Lifestyle",
    results: "1.5M Views",
    isVideo: true,
  },
  {
    id: "6",
    title: "Creator Collab",
    image: "https://images.unsplash.com/photo-1621609764095-b32bbe35cf3a?w=400&h=400&fit=crop",
    category: "Beauty",
    results: "+50K Followers",
  },
];

const TikTokWorks = () => {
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
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 to-cyan-400 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold">TikTok Works</h1>
                <p className="text-muted-foreground">30+ viral campaigns delivered</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gradient-to-r from-pink-500/10 to-cyan-400/10">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Eye, value: "100M+", label: "Total Views" },
              { icon: Users, value: "500K+", label: "Followers Gained" },
              { icon: Play, value: "50K+", label: "UGC Created" },
              { icon: TrendingUp, value: "12%", label: "Avg. Engagement" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-cyan-500" />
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
                  <span className="text-cyan-500 font-medium text-sm">{study.client}</span>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Go Viral?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let's create TikTok content that captures attention and drives real results.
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

export default TikTokWorks;
