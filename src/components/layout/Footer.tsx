import { Link } from 'react-router-dom';
import {
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from 'lucide-react';

const socialLinks = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Youtube, href: '#', label: 'YouTube' },
];

const quickLinks = [
  { name: 'Home', path: '/' },
  { name: 'About', path: '/about' },
  { name: 'Services', path: '/services' },
  { name: 'Works', path: '/works' },
  { name: 'Contact', path: '/contact' },
];

export function Footer() {
  return (
    <footer className='bg-foreground text-background'>
      <div className='container-custom py-16'>
        <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12'>
          {/* Brand */}
          <div>
            <Link to='/' className='text-3xl font-bold mb-4 block'>
              <span className='gradient-text'>Krishan</span>
              <span>.</span>
            </Link>
            <p className='text-background/70 mb-6'>
              Digital marketing expert helping brands grow their online presence
              through strategic campaigns and creative solutions.
            </p>
            <div className='flex gap-4'>
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className='w-10 h-10 rounded-full bg-background/10 flex items-center justify-center hover:bg-primary hover:text-primary-foreground transition-all duration-300'
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className='text-lg font-semibold mb-6'>Quick Links</h3>
            <ul className='space-y-3'>
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className='text-background/70 hover:text-primary transition-colors duration-300'
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className='text-lg font-semibold mb-6'>Services</h3>
            <ul className='space-y-3 text-background/70'>
              <li>Social Media Marketing</li>
              <li>Facebook Ads Management</li>
              <li>Content Creation</li>
              <li>Brand Strategy</li>
              <li>Video Editing</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className='text-lg font-semibold mb-6'>Contact Info</h3>
            <ul className='space-y-4'>
              <li className='flex items-center gap-3 text-background/70'>
                <Mail size={18} className='text-primary' />
                Krishan@digitalmarketer.com
              </li>
              <li className='flex items-center gap-3 text-background/70'>
                <Phone size={18} className='text-primary' />
                +1 (555) 123-4567
              </li>
              <li className='flex items-center gap-3 text-background/70'>
                <MapPin size={18} className='text-primary' />
                New York, NY, USA
              </li>
            </ul>
          </div>
        </div>

        <div className='border-t border-background/10 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4'>
          <p className='text-background/50 text-sm'>
            © {new Date().getFullYear()} Krishan Digital. All rights reserved.
          </p>
          <div className='flex gap-6 text-sm text-background/50'>
            <a href='#' className='hover:text-primary transition-colors'>
              Privacy Policy
            </a>
            <a href='#' className='hover:text-primary transition-colors'>
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
