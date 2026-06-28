import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, FaLinkedinIn, FaGithub } from 'react-icons/fa';
import { FiSend } from 'react-icons/fi';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null); // 'success' | 'error'

  const contactInfos = [
    {
      icon: <FaEnvelope className="text-indigo-500" size={18} />,
      label: 'Email Me',
      value: 'manojpvt27@gmail.com',
      url: 'mailto:manojpvt27@gmail.com'
    },
    {
      icon: <FaPhoneAlt className="text-purple-500" size={16} />,
      label: 'Phone Call',
      value: '+91 97174 52140',
      url: 'tel:+919717452140'
    },
    {
      icon: <FaMapMarkerAlt className="text-pink-500" size={18} />,
      label: 'Current Location',
      value: 'Gurugram, India',
      url: 'https://maps.google.com/?q=Gurugram,India'
    }
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const tempErrors = {};
    if (!formData.name.trim()) tempErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      tempErrors.email = 'Email is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      tempErrors.email = 'Email format is invalid';
    }
    if (!formData.message.trim()) tempErrors.message = 'Message is required';
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    // Simulate API request
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitStatus('success');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitStatus(null), 4000);
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 px-6 relative overflow-hidden">
      <div className="max-w-6xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6 }}
            className="text-3xl sm:text-4xl font-extrabold font-space text-gray-900 dark:text-white"
          >
            Get In{' '}
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              Touch
            </span>
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: '80px' }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 bg-gradient-to-r from-indigo-500 to-purple-500 mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Dashboard Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          
          {/* Left - Contact Cards - 5 Cols */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-between gap-6"
          >
            <div className="space-y-6">
              {contactInfos.map((info, idx) => (
                <a
                  href={info.url}
                  target="_blank"
                  rel="noreferrer"
                  key={idx}
                  className="p-5 rounded-3xl glass-card flex items-center gap-5 border border-black/5 dark:border-white/5 relative overflow-hidden group"
                >
                  <div className="p-3.5 rounded-2xl bg-black/[0.02] dark:bg-white/[0.02] border border-black/5 dark:border-white/5 flex items-center justify-center text-gray-700 dark:text-gray-300 group-hover:scale-110 transition-transform">
                    {info.icon}
                  </div>
                  <div>
                    <div className="text-3xs font-extrabold uppercase tracking-wider text-gray-450 dark:text-gray-550 font-space mb-0.5">
                      {info.label}
                    </div>
                    <div className="text-sm font-bold font-space text-gray-950 dark:text-white">
                      {info.value}
                    </div>
                  </div>
                </a>
              ))}
            </div>

            {/* Social card wrapper */}
            <div className="p-6 rounded-3xl glass-card border border-black/5 dark:border-white/5 text-center lg:text-left">
              <h4 className="text-xs font-bold font-space text-gray-950 dark:text-white uppercase tracking-wider mb-4">
                Connect on Social Networks
              </h4>
              <div className="flex justify-center lg:justify-start items-center space-x-3.5">
                {[
                  { icon: <FaGithub size={18} />, url: 'https://github.com/manojpvt27' },
                  { icon: <FaLinkedinIn size={18} />, url: 'https://www.linkedin.com/in/manoj-bhatt-13851b312/' }
                ].map((social, idx) => (
                  <a
                    key={idx}
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    className="p-3 rounded-2xl border border-black/5 dark:border-white/5 bg-white/40 dark:bg-black/40 text-gray-650 dark:text-gray-300 hover:text-indigo-650 dark:hover:text-purple-400 hover:scale-110 hover:-translate-y-1 active:scale-95 transition-all shadow-sm"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right - Contact Form - 7 Cols */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7 p-8 rounded-3xl glass-card border border-black/5 dark:border-white/5 flex flex-col justify-between"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <h3 className="text-lg font-bold font-space text-gray-950 dark:text-white mb-6">
                Send a Message
              </h3>

              {/* Name Field */}
              <div className="relative">
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  placeholder="Your Name"
                  className={`w-full px-5 py-4 rounded-2xl bg-black/[0.015] dark:bg-white/[0.015] border text-sm font-space text-gray-950 dark:text-white placeholder-gray-450 focus:outline-none focus:border-indigo-500 dark:focus:border-purple-400 focus:bg-white dark:focus:bg-black/40 transition-all ${
                    errors.name ? 'border-red-500/50' : 'border-black/5 dark:border-white/5'
                  }`}
                />
                {errors.name && (
                  <span className="text-3xs text-red-500 font-semibold font-space absolute right-4 top-4">
                    {errors.name}
                  </span>
                )}
              </div>

              {/* Email Field */}
              <div className="relative">
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Your Email Address"
                  className={`w-full px-5 py-4 rounded-2xl bg-black/[0.015] dark:bg-white/[0.015] border text-sm font-space text-gray-950 dark:text-white placeholder-gray-450 focus:outline-none focus:border-indigo-500 dark:focus:border-purple-400 focus:bg-white dark:focus:bg-black/40 transition-all ${
                    errors.email ? 'border-red-500/50' : 'border-black/5 dark:border-white/5'
                  }`}
                />
                {errors.email && (
                  <span className="text-3xs text-red-500 font-semibold font-space absolute right-4 top-4">
                    {errors.email}
                  </span>
                )}
              </div>

              {/* Message Field */}
              <div className="relative">
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  rows="4"
                  placeholder="Write your message here..."
                  className={`w-full px-5 py-4 rounded-2xl bg-black/[0.015] dark:bg-white/[0.015] border text-sm font-space text-gray-950 dark:text-white placeholder-gray-450 focus:outline-none focus:border-indigo-500 dark:focus:border-purple-400 focus:bg-white dark:focus:bg-black/40 transition-all resize-none ${
                    errors.message ? 'border-red-500/50' : 'border-black/5 dark:border-white/5'
                  }`}
                />
                {errors.message && (
                  <span className="text-3xs text-red-500 font-semibold font-space absolute right-4 top-4">
                    {errors.message}
                  </span>
                )}
              </div>

              {/* Submit Action */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 rounded-2xl bg-gradient-to-r from-indigo-650 to-purple-650 hover:from-indigo-600 hover:to-purple-600 text-white font-medium flex items-center justify-center gap-2 hover:scale-101 active:scale-99 transition-all cursor-pointer shadow-md shadow-indigo-650/15 disabled:opacity-50 group"
              >
                {isSubmitting ? (
                  <span>Sending Message...</span>
                ) : (
                  <>
                    <span>Send Message</span>
                    <FiSend className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </>
                )}
              </button>

              {/* Submit Status log */}
              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-700 dark:text-emerald-400 text-xs font-semibold font-space text-center"
                >
                  ✓ Your message has been sent successfully. Thank you!
                </motion.div>
              )}
            </form>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
