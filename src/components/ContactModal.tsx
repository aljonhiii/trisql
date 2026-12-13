import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BrandWordmark } from './MarqueeLogos';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('Student / Learner');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setName('');
    setEmail('');
    setMessage('');
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={resetAndClose}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] rounded-[24px] bg-white p-7 sm:p-9 shadow-[0_24px_80px_rgba(0,0,0,0.28)] relative"
          >
            <button
              onClick={resetAndClose}
              aria-label="Close contact dialog"
              className="absolute top-6 right-6 w-9 h-9 rounded-full bg-[#F1E8D9] hover:bg-[#E4D8C4] flex items-center justify-center text-black transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <BrandWordmark light={false} compact />

            {submitted ? (
              <div className="py-10 text-center">
                <div className="w-12 h-12 rounded-full bg-[#F1E8D9] text-[#4E392E] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 text-[24px] font-normal tracking-[-0.02em] text-black">
                  Thank you for connecting
                </h3>
                <p className="mt-2 text-[13px] text-black/65 max-w-[340px] mx-auto leading-relaxed">
                  The TRISQL team at Western Mindanao State University has
                  received your inquiry and will reach out shortly.
                </p>
                <button
                  onClick={resetAndClose}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#4E392E] hover:bg-[#3F2C22] text-white px-6 py-2.5 text-[12.5px] font-medium transition-colors cursor-pointer"
                >
                  <span>Return to TRISQL</span>
                </button>
              </div>
            ) : (
              <>
                <h3
                  id="contact-modal-title"
                  className="mt-5 text-[26px] font-normal tracking-[-0.025em] text-black"
                >
                  Connect with TRISQL
                </h3>
                <p className="mt-1.5 text-[13px] text-black/65 leading-relaxed">
                  Partner with our WMSU Computer Science founders, discuss
                  SapienTrina pilot access, or collaborate on software projects.
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-black/55 mb-1.5">
                        Full Name
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your name"
                        className="w-full rounded-[12px] bg-[#F6F3EE] border border-transparent focus:border-[#97A8BB] focus:bg-white px-3.5 py-2.5 text-[13px] text-black outline-none transition"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-medium uppercase tracking-wider text-black/55 mb-1.5">
                        Email
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@wmsu.edu.ph"
                        className="w-full rounded-[12px] bg-[#F6F3EE] border border-transparent focus:border-[#97A8BB] focus:bg-white px-3.5 py-2.5 text-[13px] text-black outline-none transition"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-black/55 mb-1.5">
                      I am reaching out as
                    </label>
                    <select
                      value={role}
                      onChange={(e) => setRole(e.target.value)}
                      className="w-full rounded-[12px] bg-[#F6F3EE] border border-transparent focus:border-[#97A8BB] focus:bg-white px-3.5 py-2.5 text-[13px] text-black outline-none transition"
                    >
                      <option>Student / Learner</option>
                      <option>Faculty / Academic Partner</option>
                      <option>Wadhwani Mentor / Evaluator</option>
                      <option>Client / Collaborator</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium uppercase tracking-wider text-black/55 mb-1.5">
                      Message
                    </label>
                    <textarea
                      rows={3}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us how you'd like to collaborate with TRISQL..."
                      className="w-full rounded-[12px] bg-[#F6F3EE] border border-transparent focus:border-[#97A8BB] focus:bg-white px-3.5 py-2.5 text-[13px] text-black outline-none transition resize-none"
                    />
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="text-[11px] text-black/50">
                      WMSU • Zamboanga City, PH
                    </span>
                    <button
                      type="submit"
                      className="group inline-flex items-center gap-2 rounded-full bg-[#4E392E] hover:bg-[#3F2C22] text-white px-6 py-2.5 text-[12.5px] font-medium transition-colors cursor-pointer"
                    >
                      <span>Send Inquiry</span>
                      <ArrowRight
                        className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-rotate-45"
                        strokeWidth={1.8}
                      />
                    </button>
                  </div>
                </form>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
