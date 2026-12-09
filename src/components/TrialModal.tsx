import { useState, useEffect, type FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Check, MessageCircle, ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, STUDIO_INFO } from '../data/studioData';

interface TrialModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialGoal?: string;
  initialPlan?: string;
}

export function TrialModal({
  isOpen,
  onClose,
  initialGoal = 'Muscle Gain',
  initialPlan = '',
}: TrialModalProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState(initialGoal || 'Muscle Gain');
  const [plan, setPlan] = useState(initialPlan);
  const [workoutTime, setWorkoutTime] = useState('Evening');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState<{
    deliveryMode: 'cloud_api' | 'whatsapp_handoff';
    whatsappUrl: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setGoal(initialGoal || 'Muscle Gain');
      setPlan(initialPlan || '');
      setMessage('');
      setError('');
      setIsSubmitting(false);
      setConfirmation(null);
    }
  }, [isOpen, initialGoal, initialPlan]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const digits = phone.replace(/\D/g, '');
    const cleanedMessage = message.trim();

    if (cleanedName.length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (digits.length < 10 || digits.length > 15) {
      setError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: cleanedName,
          phone: phone.trim(),
          goal,
          workoutTime,
          plan,
          message: cleanedMessage,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        deliveryMode?: 'cloud_api' | 'whatsapp_handoff';
        whatsappUrl?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(payload.error || 'Unable to submit right now. Please try again.');
        setIsSubmitting(false);
        return;
      }

      const fallbackUrl = buildWhatsAppUrl(
        `*New Zeus Fitness Studio Inquiry*\nName: ${cleanedName}\nPhone: ${phone.trim()}\nGoal: ${goal}\nPreferred Time: ${workoutTime}${
          plan ? `\nPlan Interest: ${plan}` : ''
        }${cleanedMessage ? `\nMessage: ${cleanedMessage}` : ''}`
      );

      const safeUrl =
        payload.whatsappUrl && payload.whatsappUrl.startsWith('https://wa.me/')
          ? payload.whatsappUrl
          : fallbackUrl;

      setConfirmation({
        deliveryMode: payload.deliveryMode === 'cloud_api' ? 'cloud_api' : 'whatsapp_handoff',
        whatsappUrl: safeUrl,
      });
    } catch {
      setError('Network error while connecting to the studio server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-[#0E0E10]/85 backdrop-blur-sm"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="trial-modal-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 18, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-[#1A1A1E] border border-[#E8E3D8]/20 p-5 sm:p-8 pb-[max(1.25rem,env(safe-area-inset-bottom))] text-[#E8E3D8] relative max-h-[90svh] overflow-y-auto"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close booking dialog"
              className="absolute top-5 right-5 w-9 h-9 inline-flex items-center justify-center border border-[#E8E3D8]/15 text-[#E8E3D8]/70 hover:text-[#E8E3D8] hover:border-[#E8E3D8]/40 transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {confirmation ? (
              <div className="space-y-5 py-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF2D2D]">
                  <Check className="w-4 h-4" />
                  <span>
                    {confirmation.deliveryMode === 'cloud_api'
                      ? `Sent to WhatsApp (${STUDIO_INFO.whatsappDisplay})`
                      : 'Inquiry Saved · Ready for WhatsApp'}
                  </span>
                </div>

                <h3
                  id="trial-modal-title"
                  className="font-display text-3xl font-bold uppercase text-[#E8E3D8]"
                >
                  See You on the Floor, {fullName.trim()}.
                </h3>

                <p className="text-sm text-[#E8E3D8]/80 leading-relaxed">
                  {plan ? `Selected pass: ${plan}. ` : ''}
                  Our desk team at {STUDIO_INFO.shortAddress} will welcome you for your{' '}
                  <strong className="text-[#E8E3D8]">{workoutTime}</strong> session. Tap below to
                  send your inquiry straight to WhatsApp ({STUDIO_INFO.whatsappDisplay}).
                </p>

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={confirmation.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-[#FF2D2D] text-[#0E0E10] font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#ff4747] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send on WhatsApp</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                  <button
                    type="button"
                    onClick={onClose}
                    className="px-5 py-3.5 border border-[#E8E3D8]/25 text-xs font-semibold uppercase tracking-[0.08em] hover:border-[#E8E3D8] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="pr-10 pb-3 border-b border-[#E8E3D8]/12">
                  <span className="font-mono text-xs text-[#FF2D2D] block mb-1">
                    {plan ? `Pass Inquiry · ${plan}` : 'Free Trial Session'}
                  </span>
                  <h3
                    id="trial-modal-title"
                    className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#E8E3D8]"
                  >
                    Book Your Studio Walkthrough
                  </h3>
                </div>

                {error && (
                  <div
                    role="alert"
                    className="p-3 bg-[#FF2D2D]/10 border border-[#FF2D2D] text-xs text-[#E8E3D8]"
                  >
                    {error}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-medium text-[#E8E3D8]/80 mb-1.5"
                  >
                    Full Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your name"
                    className="w-full px-3.5 py-2.5 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] placeholder:text-[#E8E3D8]/35 focus:outline-none focus:border-[#FF2D2D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-xs font-medium text-[#E8E3D8]/80 mb-1.5"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm font-mono tabular-nums text-[#E8E3D8] placeholder:text-[#E8E3D8]/35 focus:outline-none focus:border-[#FF2D2D]"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="modal-goal"
                      className="block text-xs font-medium text-[#E8E3D8]/80 mb-1.5"
                    >
                      Training Focus
                    </label>
                    <select
                      id="modal-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] focus:outline-none focus:border-[#FF2D2D]"
                    >
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="Muscle Hypertrophy">Muscle Hypertrophy</option>
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Fat Loss & Conditioning">Fat Loss & Conditioning</option>
                      <option value="Strength Foundations">Strength Foundations</option>
                      <option value="1-on-1 Personal Training">1-on-1 Personal Training</option>
                      <option value="General Fitness">General Fitness</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="modal-time"
                      className="block text-xs font-medium text-[#E8E3D8]/80 mb-1.5"
                    >
                      Preferred Time
                    </label>
                    <select
                      id="modal-time"
                      value={workoutTime}
                      onChange={(e) => setWorkoutTime(e.target.value)}
                      className="w-full px-3.5 py-2.5 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] focus:outline-none focus:border-[#FF2D2D]"
                    >
                      <option value="Morning">Morning</option>
                      <option value="Evening">Evening</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-message"
                    className="block text-xs font-medium text-[#E8E3D8]/80 mb-1.5"
                  >
                    Message for WhatsApp (Optional)
                  </label>
                  <textarea
                    id="modal-message"
                    rows={2}
                    maxLength={600}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Questions about plans, timings, or personal coaching..."
                    className="w-full px-3.5 py-2.5 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] placeholder:text-[#E8E3D8]/35 focus:outline-none focus:border-[#FF2D2D] resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#FF2D2D] text-[#0E0E10] font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#ff4747] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {isSubmitting ? 'Sending Inquiry...' : 'Start Your Chapter'}
                </button>
              </form>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
