import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, MapPin, Phone, Send, Loader2 } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { toast } from 'sonner@2.0.3';
import { SectionHeading, StaggerContainer, StaggerItem, MagneticHover } from './AnimationUtils';
import useWeb3Forms from '@web3forms/react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Replace with your actual Web3Forms Access Key
  // You can get one for free at https://web3forms.com/
  const accessKey = "27543f70-3c2f-473e-b5ca-73d4f8847c36";

  const { submit } = useWeb3Forms({
    access_key: accessKey,
    settings: {
      from_name: 'AI Portfolio Website',
      subject: `New Contact Form Message: ${formData.subject || 'Inquiry'}`,
    },
    onSuccess: (message, data) => {
      setIsSubmitting(false);
      toast.success('Message sent successfully! I\'ll get back to you soon.');
      setFormData({ name: '', email: '', subject: '', message: '' });
    },
    onError: (message, data) => {
      setIsSubmitting(false);
      toast.error('Something went wrong. Please try again later.');
      console.error(message, data);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    if (!accessKey || accessKey.includes("YOUR_ACCESS_KEY_HERE")) {
       toast.error("Contact Form is not fully configured yet. Please add your Web3Forms Access Key.", { duration: 5000 });
       setIsSubmitting(false);
       return;
    }

    submit({
      name: formData.name,
      email: formData.email,
      subject: formData.subject,
      message: formData.message,
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'mdshahbazimam14@gmail.com',
      link: 'mailto:mdshahbazimam14@gmail.com',
      gradient: 'from-teal-500 to-cyan-500',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+91 XXXXX XXXXX',
      link: 'tel:+91XXXXXXXXXX',
      gradient: 'from-blue-500 to-indigo-500',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'India',
      link: null,
      gradient: 'from-purple-500 to-pink-500',
    }
  ];

  return (
    <section className="py-20 px-4 bg-slate-50/50 relative" id="contact">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          title="Get In"
          highlight="Touch"
          subtitle="Let's discuss your next project"
        />

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-2 space-y-6"
          >
            <div>
              <h3 className="text-2xl font-semibold mb-4">Contact Information</h3>
              <p className="text-slate-500 mb-8 leading-relaxed">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
            </div>

            <StaggerContainer className="space-y-4" staggerDelay={0.1}>
              {contactInfo.map((info, index) => (
                <StaggerItem key={index}>
                  <Card className="p-4 bg-white/80 backdrop-blur-sm hover:shadow-lg transition-all duration-500 premium-card glow-teal-hover">
                    <div className="flex items-center gap-4">
                      <motion.div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        transition={{ type: 'spring', stiffness: 400 }}
                      >
                        <info.icon className="w-6 h-6 text-white" />
                      </motion.div>
                      <div>
                        <p className="text-xs text-slate-400 uppercase tracking-wider font-medium">{info.title}</p>
                        {info.link ? (
                          <a href={info.link} className="text-teal-600 hover:text-teal-700 transition-colors font-medium text-sm">
                            {info.value}
                          </a>
                        ) : (
                          <p className="text-slate-700 font-medium text-sm">{info.value}</p>
                        )}
                      </div>
                    </div>
                  </Card>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <Card
              className="p-6 text-white relative overflow-hidden"
              style={{
                background: 'linear-gradient(135deg, #0f766e 0%, #0d9488 50%, #0e7490 100%)',
              }}
            >
              <div className="relative z-10">
                <h4 className="text-xl font-semibold mb-2">Available for freelance</h4>
                <p className="text-teal-100 text-sm leading-relaxed">
                  I'm available for freelance projects and full-time opportunities. Let's create something amazing together!
                </p>
              </div>
              {/* Decorative circle */}
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-white/10 rounded-full" />
              <div className="absolute -top-4 -left-4 w-16 h-16 bg-white/5 rounded-full" />
            </Card>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3"
          >
            <Card className="p-8 bg-white/80 backdrop-blur-sm shadow-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="name" className="block mb-2 text-slate-600 text-sm font-medium">
                      Your Name
                    </label>
                    <Input
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="John Doe"
                      required
                      disabled={isSubmitting}
                      className="border-slate-200 focus:border-teal-500 transition-all duration-300"
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="block mb-2 text-slate-600 text-sm font-medium">
                      Your Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="john@example.com"
                      required
                      disabled={isSubmitting}
                      className="border-slate-200 focus:border-teal-500 transition-all duration-300"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block mb-2 text-slate-600 text-sm font-medium">
                    Subject
                  </label>
                  <Input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project Inquiry"
                    required
                    disabled={isSubmitting}
                    className="border-slate-200 focus:border-teal-500 transition-all duration-300"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block mb-2 text-slate-600 text-sm font-medium">
                    Message
                  </label>
                  <Textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={6}
                    required
                    disabled={isSubmitting}
                    className="border-slate-200 focus:border-teal-500 resize-none transition-all duration-300"
                  />
                </div>

                <MagneticHover strength={0.15}>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full bg-gradient-to-r from-teal-600 to-cyan-600 hover:from-teal-500 hover:to-cyan-500 text-white shadow-lg shadow-teal-500/20 hover:shadow-teal-500/30 transition-all duration-300 font-semibold"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        Sending...
                      </>
                    ) : (
                      <>
                        <Send className="mr-2 h-5 w-5" />
                        Send Message
                      </>
                    )}
                  </Button>
                </MagneticHover>
              </form>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
