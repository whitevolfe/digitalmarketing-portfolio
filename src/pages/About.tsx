import { motion } from 'framer-motion';
import {
  Award,
  Briefcase,
  CheckCircle,
  GraduationCap,
  Target,
  Users,
} from 'lucide-react';
import { TestimonialCard } from '@/components/TestimonialCard';

const timeline = [
  {
    year: '2023 - Present',
    title: 'Senior Digital Marketing Consultant',
    company: 'Freelance',
    description:
      'Working with global brands to scale their digital presence and ROI.',
  },
  {
    year: '2020 - 2023',
    title: 'Head of Performance Marketing',
    company: 'Growth Agency NYC',
    description:
      'Led a team of 12 marketers, managing $5M+ in annual ad spend.',
  },
  {
    year: '2018 - 2020',
    title: 'Digital Marketing Manager',
    company: 'E-commerce Solutions Inc',
    description: 'Developed and executed multi-channel marketing strategies.',
  },
  {
    year: '2016 - 2018',
    title: 'Social Media Specialist',
    company: 'Creative Digital Agency',
    description:
      'Managed social media accounts for 20+ clients across various industries.',
  },
];

const achievements = [
  { icon: Award, label: 'Meta Certified Professional', value: '2023' },
  { icon: Award, label: 'Google Ads Certified', value: '2022' },
  { icon: Users, label: 'Clients Served', value: '80+' },
  { icon: Target, label: 'Average ROAS', value: '500%' },
];

const whyChooseMe = [
  'Proven track record with 150+ successful campaigns',
  'Data-driven approach with transparent reporting',
  'Direct communication - no middlemen',
  'Industry-leading ROAS of 400-600%',
  'Available for ongoing support and optimization',
  'Multi-platform expertise across all major channels',
];

const testimonials = [
  {
    name: 'David Miller',
    role: 'CEO',
    company: 'RetailPro',
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
    quote:
      "Krishan's strategic approach to our Facebook campaigns resulted in a 450% increase in ROAS within the first quarter.",
  },
  {
    name: 'Lisa Wang',
    role: 'CMO',
    company: 'BeautyBrand',
    image:
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop',
    quote:
      'The attention to detail and creative strategies Krishan brings to every project is unmatched. Highly recommended!',
  },
];

const About = () => {
  return (
    <main className='pt-20'>
      {/* Hero Section */}
      <section className='section-padding'>
        <div className='container-custom'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className='text-primary font-semibold text-sm uppercase tracking-wider'>
                About Me
              </span>
              <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6'>
                Turning Brands Into{' '}
                <span className='gradient-text'>Success Stories</span>
              </h1>
              <p className='text-muted-foreground text-lg mb-6'>
                I'm Krishan, a digital marketing specialist with over 7 years of
                experience helping brands achieve explosive growth through
                strategic social media marketing and paid advertising.
              </p>
              <p className='text-muted-foreground'>
                My journey started in 2016 when I realized the incredible
                potential of digital marketing to transform businesses. Since
                then, I've helped 80+ clients across various industries generate
                millions in revenue through data-driven campaigns and creative
                strategies.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className='relative'
            >
              <div className='aspect-[4/5] rounded-3xl overflow-hidden'>
                <img
                  src='https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&h=750&fit=crop'
                  alt='Krishan'
                  className='w-full h-full object-cover'
                />
              </div>
              <div className='absolute -bottom-6 -left-6 bg-card shadow-xl rounded-2xl p-6 border border-border'>
                <div className='flex items-center gap-4'>
                  <div className='w-14 h-14 rounded-full gradient-bg flex items-center justify-center'>
                    <Briefcase className='w-7 h-7 text-primary-foreground' />
                  </div>
                  <div>
                    <div className='text-3xl font-bold'>7+</div>
                    <div className='text-sm text-muted-foreground'>
                      Years of Experience
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className='py-16 bg-secondary/30'>
        <div className='container-custom'>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-6'>
            {achievements.map((achievement, index) => (
              <motion.div
                key={achievement.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='bg-card border border-border rounded-2xl p-6 text-center'
              >
                <achievement.icon className='w-10 h-10 mx-auto mb-4 text-primary' />
                <div className='text-3xl font-bold gradient-text mb-2'>
                  {achievement.value}
                </div>
                <div className='text-sm text-muted-foreground'>
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Timeline */}
      <section className='section-padding'>
        <div className='container-custom'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className='text-center max-w-2xl mx-auto mb-16'
          >
            <span className='text-primary font-semibold text-sm uppercase tracking-wider'>
              Experience
            </span>
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mt-4'>
              My <span className='gradient-text'>Journey</span>
            </h2>
          </motion.div>

          <div className='max-w-3xl mx-auto'>
            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className='relative pl-8 pb-12 last:pb-0 border-l-2 border-primary/20'
              >
                <div className='absolute left-0 top-0 w-4 h-4 -translate-x-[9px] rounded-full gradient-bg' />
                <span className='text-primary font-semibold text-sm'>
                  {item.year}
                </span>
                <h3 className='text-xl font-bold mt-2'>{item.title}</h3>
                <p className='text-muted-foreground font-medium'>
                  {item.company}
                </p>
                <p className='text-muted-foreground mt-2'>{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Me */}
      <section className='section-padding bg-secondary/30'>
        <div className='container-custom'>
          <div className='grid lg:grid-cols-2 gap-12 items-center'>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className='text-primary font-semibold text-sm uppercase tracking-wider'>
                Why Choose Me
              </span>
              <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mt-4 mb-8'>
                What Sets Me <span className='gradient-text'>Apart</span>
              </h2>
              <div className='space-y-4'>
                {whyChooseMe.map((point, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className='flex items-center gap-4'
                  >
                    <CheckCircle className='w-6 h-6 text-success flex-shrink-0' />
                    <span className='text-foreground/80'>{point}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className='grid grid-cols-2 gap-4'
            >
              <div className='space-y-4'>
                <div className='aspect-square rounded-2xl overflow-hidden'>
                  <img
                    src='https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=400&fit=crop'
                    alt='Analytics'
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='aspect-[4/3] rounded-2xl overflow-hidden'>
                  <img
                    src='https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=400&h=300&fit=crop'
                    alt='Dashboard'
                    className='w-full h-full object-cover'
                  />
                </div>
              </div>
              <div className='space-y-4 pt-8'>
                <div className='aspect-[4/3] rounded-2xl overflow-hidden'>
                  <img
                    src='https://images.unsplash.com/photo-1553877522-43269d4ea984?w=400&h=300&fit=crop'
                    alt='Strategy'
                    className='w-full h-full object-cover'
                  />
                </div>
                <div className='aspect-square rounded-2xl overflow-hidden'>
                  <img
                    src='https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=400&h=400&fit=crop'
                    alt='Marketing'
                    className='w-full h-full object-cover'
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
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
            <h2 className='text-3xl sm:text-4xl lg:text-5xl font-bold mt-4'>
              Client <span className='gradient-text'>Success Stories</span>
            </h2>
          </motion.div>

          <div className='grid md:grid-cols-2 gap-8 max-w-4xl mx-auto'>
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
    </main>
  );
};

export default About;
