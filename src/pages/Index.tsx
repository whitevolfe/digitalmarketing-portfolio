import { HeroSection } from '@/components/home/HeroSection';
import { BrandSlider } from '@/components/home/BrandSlider';
import { ServicesPreview } from '@/components/home/ServicesPreview';
import { FeaturedWorks } from '@/components/home/FeaturedWorks';
import { TestimonialCard } from '@/components/TestimonialCard';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const testimonials = [
  {
    name: 'Sarah Johnson',
    role: 'CEO',
    company: 'Fashion Forward',
    image:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
    quote:
      'Krishan transformed our social media presence completely. Our sales increased by 300% in just 3 months!',
  },
  {
    name: 'Michael Chen',
    role: 'Founder',
    company: 'TechStart',
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop',
    quote:
      "The Facebook ad campaigns Krishan created were incredibly effective. Best ROI we've ever seen on marketing.",
  },
  {
    name: 'Emily Davis',
    role: 'Marketing Director',
    company: 'Gourmet Foods',
    image:
      'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
    quote:
      'Working with Krishan was a game-changer for our restaurant chain. The TikTok strategy brought us thousands of new customers.',
  },
];

const Index = () => {
  return (
    <main>
      <HeroSection />
      <BrandSlider />
      <ServicesPreview />
      <FeaturedWorks />

      {/* Testimonials Section */}
      <section className='section-padding'>
        <div className='container-custom'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center max-w-2xl mx-auto mb-16'
          >
            <span className='text-primary font-semibold text-sm uppercase tracking-wider'>
              Testimonials
            </span>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-6'>
              What <span className='gradient-text'>Clients Say</span>
            </h2>
            <p className='text-muted-foreground text-lg'>
              Don't just take my word for it. Here's what some of my clients
              have to say about working together.
            </p>
          </motion.div>

          <div className='grid md:grid-cols-2 lg:grid-cols-3 gap-8'>
            {testimonials.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.name}
                {...testimonial}
                delay={index * 0.1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className='section-padding gradient-dark text-background'>
        <div className='container-custom'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center max-w-3xl mx-auto'
          >
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mb-6'>
              Ready to <span className='gradient-text'>Scale Your Brand?</span>
            </h2>
            <p className='text-background/70 text-lg mb-10'>
              Let's discuss how we can work together to achieve your marketing
              goals and take your business to the next level.
            </p>
            <div className='flex flex-wrap justify-center gap-4'>
              <Button size='xl' variant='gradient' asChild>
                <Link to='/contact'>
                  Start a Project <ArrowRight className='ml-2' size={20} />
                </Link>
              </Button>
              <Button
                size='xl'
                className='bg-background/10 text-background border border-background/20 hover:bg-background/20'
                asChild
              >
                <Link to='/works'>View Portfolio</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  );
};

export default Index;
