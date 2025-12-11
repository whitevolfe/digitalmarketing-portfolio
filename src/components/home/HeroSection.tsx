import { motion } from 'framer-motion';
import { ArrowRight, Download, Play } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

export function HeroSection() {
  return (
    <section className='min-h-screen flex items-center pt-20 overflow-hidden'>
      <div className='container-custom'>
        <div className='grid lg:grid-cols-2 gap-12 items-center'>
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className='inline-flex items-center gap-2 bg-secondary px-4 py-2 rounded-full mb-6'
            >
              <span className='w-2 h-2 bg-success rounded-full animate-pulse' />
              <span className='text-sm font-medium text-muted-foreground'>
                Available for new projects
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className='text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-6'
            >
              I'm <span className='gradient-text'>Krishan</span>,
              <br />
              Digital Marketing
              <br />
              Expert
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className='text-lg text-muted-foreground max-w-lg mb-8'
            >
              Helping brands grow their online presence through strategic social
              media campaigns, paid advertising, and creative content that
              converts.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className='flex flex-wrap gap-4'
            >
              <Button size='lg' variant='gradient' asChild>
                <Link to='/contact'>
                  Hire Me <ArrowRight className='ml-2' size={20} />
                </Link>
              </Button>
              <Button size='lg' variant='hero-outline' asChild>
                <Link to='/works'>
                  View Works <Play className='ml-2' size={18} />
                </Link>
              </Button>
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className='grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-border'
            >
              <div>
                <div className='text-3xl sm:text-4xl font-bold gradient-text'>
                  7+
                </div>
                <div className='text-sm text-muted-foreground mt-1'>
                  Years Experience
                </div>
              </div>
              <div>
                <div className='text-3xl sm:text-4xl font-bold gradient-text'>
                  150+
                </div>
                <div className='text-sm text-muted-foreground mt-1'>
                  Projects Done
                </div>
              </div>
              <div>
                <div className='text-3xl sm:text-4xl font-bold gradient-text'>
                  80+
                </div>
                <div className='text-sm text-muted-foreground mt-1'>
                  Happy Clients
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className='relative'
          >
            <div className='relative z-10'>
              <div className='aspect-square max-w-md mx-auto rounded-3xl overflow-hidden bg-gradient-to-br from-primary/20 to-accent/20 p-1'>
                <div className='w-full h-full rounded-3xl overflow-hidden bg-secondary'>
                  <img
                    src='https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop&crop=face'
                    alt='Krishan - Digital Marketing Expert'
                    className='w-full h-full object-cover'
                  />
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className='absolute -top-4 -right-4 bg-card shadow-xl rounded-2xl p-4 border border-border'
              >
                <div className='flex items-center gap-3'>
                  <div className='w-12 h-12 rounded-full gradient-bg flex items-center justify-center'>
                    <span className='text-xl'>🚀</span>
                  </div>
                  <div>
                    <div className='text-2xl font-bold'>500%</div>
                    <div className='text-xs text-muted-foreground'>
                      Avg. ROAS
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
                className='absolute -bottom-4 -left-4 bg-card shadow-xl rounded-2xl p-4 border border-border'
              >
                <div className='flex items-center gap-3'>
                  <div className='w-12 h-12 rounded-full bg-success/20 flex items-center justify-center'>
                    <span className='text-xl'>💰</span>
                  </div>
                  <div>
                    <div className='text-2xl font-bold'>$2M+</div>
                    <div className='text-xs text-muted-foreground'>
                      Ad Spend Managed
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Background Decorations */}
            <div className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] rounded-full bg-gradient-to-r from-primary/5 to-accent/5 blur-3xl -z-10' />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
