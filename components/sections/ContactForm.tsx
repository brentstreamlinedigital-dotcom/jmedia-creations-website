"use client";

import { motion } from "framer-motion";

export const ContactForm = () => {
  return (
    <div className="bg-neutral-900/30 border border-white/5 self-start relative w-full overflow-hidden min-h-[600px]">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="w-full h-full"
      >
        <iframe
          src="https://forms.fillout.com/t/eCHEg7D6Yrus"
          width="100%"
          height="700px"
          frameBorder="0"
          title="JMedia Contact Form"
          className="w-full"
          style={{ background: 'transparent' }}
        ></iframe>
      </motion.div>
    </div>
  );
};

