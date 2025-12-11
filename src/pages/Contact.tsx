import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const Contact = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast({
      title: 'Message sent!',
      description:
        "Thanks for reaching out. I'll get back to you within 24 hours.",
    });

    setFormData({ name: '', email: '', phone: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <main className='pt-20'>
      {/* Hero */}
      <section className='section-padding pb-12'>
        <div className='container-custom'>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className='text-center max-w-3xl mx-auto'
          >
            <span className='text-primary font-semibold text-sm uppercase tracking-wider'>
              Contact
            </span>
            <h1 className='text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6'>
              Let's <span className='gradient-text'>Work Together</span>
            </h1>
            <p className='text-muted-foreground text-lg'>
              Ready to take your digital marketing to the next level? Get in
              touch and let's discuss how I can help grow your brand.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section className='section-padding pt-0'>
        <div className='container-custom'>
          <div className='grid lg:grid-cols-2 gap-12'>
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className='bg-card border border-border rounded-3xl p-8 lg:p-12'>
                <h2 className='text-2xl font-bold mb-6'>Send a Message</h2>
                <form onSubmit={handleSubmit} className='space-y-6'>
                  <div>
                    <label
                      htmlFor='name'
                      className='block text-sm font-medium mb-2'
                    >
                      Full Name
                    </label>
                    <Input
                      id='name'
                      name='name'
                      value={formData.name}
                      onChange={handleChange}
                      placeholder='John Doe'
                      required
                      className='h-12'
                    />
                  </div>
                  <div>
                    <label
                      htmlFor='email'
                      className='block text-sm font-medium mb-2'
                    >
                      Email Address
                    </label>
                    <Input
                      id='email'
                      name='email'
                      type='email'
                      value={formData.email}
                      onChange={handleChange}
                      placeholder='john@example.com'
                      required
                      className='h-12'
                    />
                  </div>
                  <div>
                    <label
                      htmlFor='phone'
                      className='block text-sm font-medium mb-2'
                    >
                      Phone Number (Optional)
                    </label>
                    <Input
                      id='phone'
                      name='phone'
                      type='tel'
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder='+1 (555) 123-4567'
                      className='h-12'
                    />
                  </div>
                  <div>
                    <label
                      htmlFor='message'
                      className='block text-sm font-medium mb-2'
                    >
                      Your Message
                    </label>
                    <Textarea
                      id='message'
                      name='message'
                      value={formData.message}
                      onChange={handleChange}
                      placeholder='Tell me about your project...'
                      rows={5}
                      required
                    />
                  </div>
                  <Button
                    type='submit'
                    size='lg'
                    variant='gradient'
                    className='w-full'
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      'Sending...'
                    ) : (
                      <>
                        Send Message <Send className='ml-2 w-5 h-5' />
                      </>
                    )}
                  </Button>
                </form>
              </div>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className='space-y-8'
            >
              <div>
                <h2 className='text-2xl font-bold mb-6'>Get in Touch</h2>
                <p className='text-muted-foreground mb-8'>
                  I'm always open to discussing new projects, creative ideas, or
                  opportunities to be part of your vision.
                </p>
              </div>

              <div className='space-y-6'>
                <div className='flex items-start gap-4'>
                  <div className='w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center flex-shrink-0'>
                    <Mail className='w-6 h-6 text-primary-foreground' />
                  </div>
                  <div>
                    <h3 className='font-semibold mb-1'>Email</h3>
                    <a
                      href='mailto:Krishan@digitalmarketer.com'
                      className='text-muted-foreground hover:text-primary transition-colors'
                    >
                      Krishan@digitalmarketer.com
                    </a>
                  </div>
                </div>

                <div className='flex items-start gap-4'>
                  <div className='w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center flex-shrink-0'>
                    <Phone className='w-6 h-6 text-primary-foreground' />
                  </div>
                  <div>
                    <h3 className='font-semibold mb-1'>Phone</h3>
                    <a
                      href='tel:+15551234567'
                      className='text-muted-foreground hover:text-primary transition-colors'
                    >
                      +1 (555) 123-4567
                    </a>
                  </div>
                </div>

                <div className='flex items-start gap-4'>
                  <div className='w-14 h-14 rounded-2xl gradient-bg flex items-center justify-center flex-shrink-0'>
                    <MapPin className='w-6 h-6 text-primary-foreground' />
                  </div>
                  <div>
                    <h3 className='font-semibold mb-1'>Location</h3>
                    <p className='text-muted-foreground'>New York, NY, USA</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className='pt-8 border-t border-border'>
                <h3 className='font-semibold mb-4'>Follow Me</h3>
                <div className='flex gap-3'>
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      className='w-12 h-12 rounded-xl bg-secondary flex items-center justify-center hover:gradient-bg hover:text-primary-foreground transition-all duration-300'
                      aria-label={social.label}
                    >
                      <social.icon size={20} />
                    </a>
                  ))}
                </div>
              </div>

              {/* Map */}
              <div className='pt-8'>
                <div className='aspect-video rounded-2xl overflow-hidden bg-secondary'>
                  <iframe
                    src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976397304603!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1699900000000!5m2!1sen!2s'
                    width='100%'
                    height='100%'
                    style={{ border: 0 }}
                    allowFullScreen
                    loading='lazy'
                    referrerPolicy='no-referrer-when-downgrade'
                    title='Location Map'
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
