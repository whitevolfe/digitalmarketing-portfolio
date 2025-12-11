import { motion } from "framer-motion";
import { ArrowLeft, TrendingUp, Users, Heart, Eye } from "lucide-react";
import { Link } from "react-router-dom";
import { WorkGallery } from "@/components/WorkGallery";
import { Button } from "@/components/ui/button";

const caseStudies = [
  {
    title: "Beauty Brand Growth",
    client: "GlowUp Cosmetics",
    challenge: "Low engagement and slow follower growth despite quality products",
    solution: "UGC-focused content strategy, influencer partnerships, and Reels optimization",
    results: {
      followers: "+50K",
      engagement: "8.5%",
      sales: "+180%",
    },
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=600&h=400&fit=crop",
  },
  {
    title: "Restaurant Chain Launch",
    client: "Urban Eats",
    challenge: "New restaurant chain with zero social presence in competitive market",
    solution: "Food photography, Stories takeovers, and local influencer collaborations",
    results: {
      reach: "2M+",
      footTraffic: "+45%",
      followers: "35K",
    },
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=600&h=400&fit=crop",
  },
];

const galleryItems = [
  {
    id: "1",
    title: "Reels Campaign",
    image: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=400&h=400&fit=crop",
    category: "Beauty",
    results: "1.2M Views",
    isVideo: true,
  },
  {
    id: "2",
    title: "Carousel Post",
    image: "https://images.unsplash.com/photo-1526510747491-b9e01c910894?w=400&h=400&fit=crop",
    category: "Fashion",
    results: "50K Saves",
  },
  {
    id: "3",
    title: "Story Campaign",
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=400&h=400&fit=crop",
    category: "Lifestyle",
    results: "15K Clicks",
  },
  {
    id: "4",
    title: "Influencer Collab",
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop",
    category: "Beauty",
    results: "10K Followers",
  },
  {
    id: "5",
    title: "Product Launch",
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop",
    category: "E-commerce",
    results: "500 Sales",
  },
  {
    id: "6",
    title: "UGC Campaign",
    image: "https://images.unsplash.com/photo-1539635278303-d4002c07eae3?w=400&h=400&fit=crop",
    category: "Travel",
    results: "8% Engagement",
  },
];

const InstagramWorks = () => {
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
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-pink-500 via-purple-500 to-orange-400 flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-8 h-8 text-white" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <div>
                <h1 className="text-4xl sm:text-5xl font-bold">Instagram Works</h1>
                <p className="text-muted-foreground">40+ successful campaigns delivered</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-orange-400/10">
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Users, value: "500K+", label: "Followers Gained" },
              { icon: Heart, value: "5M+", label: "Engagements" },
              { icon: Eye, value: "50M+", label: "Impressions" },
              { icon: TrendingUp, value: "8.5%", label: "Avg. Engagement" },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-card border border-border rounded-xl p-6 text-center"
              >
                <stat.icon className="w-8 h-8 mx-auto mb-3 text-pink-500" />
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
                  <span className="text-pink-500 font-medium text-sm">{study.client}</span>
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
            <h2 className="text-3xl font-bold mb-4">Ready to Grow Your Instagram?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Let's create an Instagram strategy that builds your brand and drives real engagement.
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

export default InstagramWorks;
