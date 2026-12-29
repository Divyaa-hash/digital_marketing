import { motion } from 'framer-motion';

const FloatingWhatsAppButton = () => {
  const whatsappNumber = '918778221369';
  const whatsappUrl = `https://wa.me/${whatsappNumber}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed top-6 right-6 z-50 p-2 rounded-full shadow-2xl hover:shadow-green-500/50 transition-all"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      style={{
        boxShadow: '0 4px 20px rgba(34, 197, 94, 0.4)'
      }}
    >
      <img
        src="/images/whatsapp-contact.jpeg"
        alt="WhatsApp"
        className="w-12 h-12 object-contain"
      />
    </motion.a>
  );
};

export default FloatingWhatsAppButton;
