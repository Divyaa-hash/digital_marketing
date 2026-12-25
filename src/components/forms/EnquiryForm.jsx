import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react';
import Button from '../common/Button';

const EnquiryForm = ({ title = 'Send Us a Message', className = '' }) => {
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm();
  const [submitStatus, setSubmitStatus] = useState(null);

  const onSubmit = (data) => {
    try {
      setSubmitStatus('loading');
      
      // Format the message for WhatsApp
      const message = `*New Enquiry from Website*

*Name:* ${data.fullName}
*Email:* ${data.email}
*Phone:* ${data.phone}
*Company:* ${data.company || 'Not specified'}
*Enquiry Type:* ${data.enquiryType}
*Message:*
${data.message}

---
Sent from BalaNex Technologies Website`;

      // Redirect to WhatsApp
      const whatsappNumber = '918778221369';
      const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
      
      // Open WhatsApp in new tab after a short delay
      setTimeout(() => {
        window.open(whatsappUrl, '_blank');
        setSubmitStatus('success');
        setTimeout(() => setSubmitStatus(null), 5000);
      }, 500);
    } catch (error) {
      setSubmitStatus('error');
      setTimeout(() => setSubmitStatus(null), 5000);
    }
  };

  return (
    <motion.div
      className={`bg-black/60 backdrop-blur-sm rounded-2xl shadow-xl p-8 border border-yellow-400/30 ${className}`}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
    >
      <h3 className="text-sub-h3 md:text-sub-h3-tablet text-sub-h3-mobile font-bold text-white mb-6">{title}</h3>

      {submitStatus === 'success' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-green-900/50 border border-green-500/50 rounded-lg flex items-center"
        >
          <CheckCircle className="text-green-400 mr-2" size={20} />
          <span className="text-green-200">Thank you! Your enquiry has been submitted successfully via WhatsApp.</span>
        </motion.div>
      )}

      {submitStatus === 'error' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 p-4 bg-red-900/50 border border-red-500/50 rounded-lg flex items-center"
        >
          <AlertCircle className="text-red-400 mr-2" size={20} />
          <span className="text-red-200">Something went wrong. Please try again.</span>
        </motion.div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        <div>
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
            Full Name *
          </label>
          <input
            type="text"
            id="fullName"
            {...register('fullName', { required: 'Full name is required' })}
            className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all text-white placeholder-gray-500"
            placeholder="John Doe"
          />
          {errors.fullName && (
            <p className="mt-1 text-sm text-red-400">{errors.fullName.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
            Email Address *
          </label>
          <input
            type="email"
            id="email"
            {...register('email', {
              required: 'Email is required',
              pattern: {
                value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                message: 'Invalid email address'
              }
            })}
            className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all text-white placeholder-gray-500"
            placeholder="john@example.com"
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-400">{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-sm font-medium text-gray-300 mb-2">
            Phone Number *
          </label>
          <input
            type="tel"
            id="phone"
            {...register('phone', {
              required: 'Phone number is required',
              pattern: {
                value: /^[0-9]{10,15}$/,
                message: 'Invalid phone number'
              }
            })}
            className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all text-white placeholder-gray-500"
            placeholder="9876543210"
          />
          {errors.phone && (
            <p className="mt-1 text-sm text-red-400">{errors.phone.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-2">
            Company / Organization
          </label>
          <input
            type="text"
            id="company"
            {...register('company')}
            className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all text-white placeholder-gray-500"
            placeholder="Your Company Name"
          />
        </div>

        <div>
          <label htmlFor="enquiryType" className="block text-sm font-medium text-gray-300 mb-2">
            Enquiry Type *
          </label>
          <select
            id="enquiryType"
            {...register('enquiryType', { required: 'Please select an enquiry type' })}
            className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all text-white"
          >
            <option value="" className="bg-gray-800">Select an option</option>
            <option value="digital-marketing" className="bg-gray-800">Digital Marketing</option>
            <option value="ai-automation" className="bg-gray-800">AI & Automation</option>
            <option value="website-development" className="bg-gray-800">Website Development</option>
            <option value="business-growth" className="bg-gray-800">Business Growth</option>
            <option value="academy" className="bg-gray-800">BM Academy / Courses</option>
            <option value="other" className="bg-gray-800">Other</option>
          </select>
          {errors.enquiryType && (
            <p className="mt-1 text-sm text-red-400">{errors.enquiryType.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
            Message *
          </label>
          <textarea
            id="message"
            rows={4}
            {...register('message', { required: 'Message is required' })}
            className="w-full px-4 py-3 bg-black/40 border border-gray-600 rounded-lg focus:ring-2 focus:ring-yellow-400 focus:border-transparent transition-all resize-none text-white placeholder-gray-500"
            placeholder="Tell us about your project or enquiry..."
          />
          {errors.message && (
            <p className="mt-1 text-sm text-red-400">{errors.message.message}</p>
          )}
        </div>

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? (
            <>
              <Loader2 className="mr-2 animate-spin" size={20} />
              Sending...
            </>
          ) : (
            <>
              <Send className="mr-2" size={20} />
              Send via WhatsApp
            </>
          )}
        </Button>
      </form>
    </motion.div>
  );
};

export default EnquiryForm;
