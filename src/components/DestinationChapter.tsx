import { useState, type FormEvent } from 'react';
import {
  MapPin,
  Clock,
  Phone,
  Navigation,
  Copy,
  Check,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react';
import { STUDIO_INFO, buildWhatsAppUrl } from '../data/studioData';
import CurvedInput from './CurvedInput';

const LANDMARKS = [
  {
    id: 'zeus',
    label: 'Zeus Fitness Studio',
    detail: '1st Floor, RV Mall · Main Training Floor & Reception',
    x: 52,
    y: 44,
    primary: true,
  },
  {
    id: 'bavani',
    label: 'Bavani Textiles',
    detail: 'Adjacent Bazzar Street Landmark · 15m Walk',
    x: 30,
    y: 56,
    primary: false,
  },
  {
    id: 'ecr',
    label: 'Pudupattinam Junction',
    detail: 'Easy two-wheeler & car access from East Coast Road',
    x: 78,
    y: 28,
    primary: false,
  },
] as const;

interface SubmittedConfirmation {
  fullName: string;
  phone: string;
  goal: string;
  workoutTime: string;
  message: string;
  deliveryMode: 'cloud_api' | 'whatsapp_handoff';
  whatsappUrl: string;
}

export function DestinationChapter() {
  const [selectedLandmarkId, setSelectedLandmarkId] = useState<string>('zeus');
  const [copiedPlusCode, setCopiedPlusCode] = useState(false);

  // Trial & Contact Form State
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [goal, setGoal] = useState('Muscle Gain');
  const [workoutTime, setWorkoutTime] = useState('Evening');
  const [message, setMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  const [submittedData, setSubmittedData] = useState<SubmittedConfirmation | null>(null);

  // Quick CurvedInput WhatsApp Bar State
  const [quickMessage, setQuickMessage] = useState('');
  const [quickSending, setQuickSending] = useState(false);
  const [quickError, setQuickError] = useState('');
  const [quickResult, setQuickResult] = useState<{
    message: string;
    deliveryMode: 'cloud_api' | 'whatsapp_handoff';
    whatsappUrl: string;
  } | null>(null);

  const selectedLandmark =
    LANDMARKS.find((l) => l.id === selectedLandmarkId) || LANDMARKS[0];

  const handleQuickWhatsAppSubmit = async (rawValue: string) => {
    const cleaned = rawValue.trim();
    if (cleaned.length < 2) {
      setQuickError('Enter a message or 10-digit phone number to send to WhatsApp.');
      return;
    }

    setQuickError('');
    setQuickSending(true);

    try {
      const response = await fetch('/api/quick-whatsapp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: cleaned }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
        deliveryMode?: 'cloud_api' | 'whatsapp_handoff';
        whatsappUrl?: string;
      };

      if (!response.ok || !payload.ok) {
        setQuickError(payload.error || 'Could not send right now. Please try again.');
        setQuickSending(false);
        return;
      }

      const fallbackUrl = buildWhatsAppUrl(
        `*Quick WhatsApp Message — Zeus Fitness Studio*\nMessage: ${cleaned}`
      );
      const safeUrl =
        payload.whatsappUrl && payload.whatsappUrl.startsWith('https://wa.me/')
          ? payload.whatsappUrl
          : fallbackUrl;

      setQuickResult({
        message: cleaned,
        deliveryMode: payload.deliveryMode === 'cloud_api' ? 'cloud_api' : 'whatsapp_handoff',
        whatsappUrl: safeUrl,
      });
      setQuickMessage('');
    } catch {
      setQuickError('Network error reaching the studio server. Please try again.');
    } finally {
      setQuickSending(false);
    }
  };

  const handleCopyPlusCode = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_INFO.plusCode);
      setCopiedPlusCode(true);
      setTimeout(() => setCopiedPlusCode(false), 2000);
    } catch {
      setCopiedPlusCode(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const cleanedName = fullName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    const cleanedMessage = message.trim();

    if (cleanedName.length < 2) {
      setFormError('Please enter your full name.');
      return;
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      setFormError('Please enter a valid 10-digit phone or WhatsApp number.');
      return;
    }

    setFormError('');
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
        setFormError(payload.error || 'Unable to submit right now. Please try again.');
        setIsSubmitting(false);
        return;
      }

      const fallbackWhatsApp = buildWhatsAppUrl(
        `*New Zeus Fitness Studio Inquiry*\nName: ${cleanedName}\nPhone: ${phone.trim()}\nGoal: ${goal}\nPreferred Time: ${workoutTime}${
          cleanedMessage ? `\nMessage: ${cleanedMessage}` : ''
        }`
      );

      const safeUrl =
        payload.whatsappUrl && payload.whatsappUrl.startsWith('https://wa.me/')
          ? payload.whatsappUrl
          : fallbackWhatsApp;

      setSubmittedData({
        fullName: cleanedName,
        phone: phone.trim(),
        goal,
        workoutTime,
        message: cleanedMessage,
        deliveryMode: payload.deliveryMode === 'cloud_api' ? 'cloud_api' : 'whatsapp_handoff',
        whatsappUrl: safeUrl,
      });
    } catch {
      setFormError('Network error while connecting to the studio server. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <footer
      id="visit"
      className="bg-[#0E0E10] text-[#E8E3D8] pt-16 md:pt-28 pb-24 md:pb-14 border-t border-[#E8E3D8]/12"
    >
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Chapter Header + Quick CurvedInput WhatsApp Bar */}
        <div className="mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-10">
          <div>
            <div className="flex items-center gap-2.5 text-xs font-mono text-[#E8E3D8]/70 mb-4">
              <span className="text-[#FF2D2D] font-semibold">Chapter 06</span>
              <span aria-hidden="true">/</span>
              <span>The Destination</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-bold uppercase tracking-[-0.02em] leading-[1.02] text-[#E8E3D8] text-balance max-w-2xl">
              Step Onto the Floor Today.
            </h2>
          </div>

          {/* React Bits CurvedInput — Instant WhatsApp Message Dispatch */}
          <div className="w-full lg:max-w-[500px]">
            <div className="flex items-center justify-between text-xs font-mono text-[#E8E3D8]/70 mb-2">
              <span className="text-[#FF2D2D]">Instant WhatsApp Line</span>
              <span className="tabular-nums">{STUDIO_INFO.whatsappDisplay}</span>
            </div>

            <CurvedInput
              value={quickMessage}
              onChange={(val) => {
                setQuickMessage(val);
                if (quickError) setQuickError('');
              }}
              onSubmit={handleQuickWhatsAppSubmit}
              type="text"
              name="quick-whatsapp-message"
              ariaLabel="Send a quick message or phone number to Zeus Fitness Studio WhatsApp"
              placeholder="Message or number for WhatsApp..."
              buttonText={quickSending ? 'Sending...' : 'Send WhatsApp'}
              theme="dark"
              width="100%"
              bend={22}
              height={62}
              cornerRadius={16}
              borderWidth={1.5}
              fontSize={15}
              backgroundColor="#1A1A1E"
              textColor="#E8E3D8"
              placeholderColor="#8B8881"
              borderColor="rgba(232, 227, 216, 0.22)"
              buttonColor="#FF2D2D"
              buttonTextColor="#0E0E10"
              iconColor="#FF2D2D"
              shadowSize="md"
              shadowColor="#000000"
              icon={
                <g>
                  <circle cx="0" cy="0" r="11" fill="#FF2D2D" />
                  <path
                    d="M-4.5 4.2L-3.6 1.5A4.6 4.6 0 1 1 0 4.6a4.5 4.5 0 0 1-2.2-.55L-4.5 4.2Z"
                    fill="none"
                    stroke="#0E0E10"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                </g>
              }
            />

            {quickError && (
              <p role="alert" className="mt-2 text-xs text-[#FF2D2D]">
                {quickError}
              </p>
            )}

            {quickResult && (
              <div
                role="status"
                aria-live="polite"
                className="mt-3 p-3.5 bg-[#1A1A1E] border border-[#FF2D2D]/60 flex flex-wrap items-center justify-between gap-3 text-xs"
              >
                <div className="text-[#E8E3D8]/90">
                  <span className="font-mono text-[#FF2D2D] mr-2">
                    {quickResult.deliveryMode === 'cloud_api'
                      ? 'Sent to WhatsApp:'
                      : 'Ready for WhatsApp:'}
                  </span>
                  <span>“{quickResult.message}”</span>
                </div>
                <a
                  href={quickResult.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#FF2D2D] text-[#0E0E10] font-bold uppercase tracking-wider hover:bg-[#ff4747] transition-colors whitespace-nowrap"
                >
                  <span>Open WhatsApp</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>

        {/* Two-Column Action Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start pb-16 border-b border-[#E8E3D8]/12">
          {/* Left: Studio Details & Dark Interactive Map */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#E8E3D8]">
                  {STUDIO_INFO.name}
                </h3>
                <p className="text-sm text-[#E8E3D8]/65 mt-1">{STUDIO_INFO.tamilName}</p>
              </div>

              <div className="space-y-4 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#FF2D2D] shrink-0 mt-1" />
                  <p className="text-[#E8E3D8]/85 leading-relaxed">{STUDIO_INFO.address}</p>
                </div>

                <div className="flex items-center gap-3.5">
                  <Clock className="w-4 h-4 text-[#FF2D2D] shrink-0" />
                  <p className="text-[#E8E3D8]/85">{STUDIO_INFO.hours}</p>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <a
                    href={STUDIO_INFO.whatsappHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1A1E] border border-[#E8E3D8]/15 text-[#E8E3D8] font-mono text-xs tabular-nums hover:border-[#FF2D2D] hover:text-[#FF2D2D] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#FF2D2D]" />
                    <span>{STUDIO_INFO.whatsappDisplay}</span>
                  </a>

                  <a
                    href={buildWhatsAppUrl(
                      'Hi Zeus Fitness Studio! I have a question about joining.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1A1E] border border-[#FF2D2D]/50 text-[#E8E3D8] text-xs font-medium hover:bg-[#FF2D2D] hover:text-[#0E0E10] transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-[#FF2D2D] group-hover:text-current" />
                    <span>WhatsApp {STUDIO_INFO.whatsappDisplay}</span>
                  </a>

                  <a
                    href={STUDIO_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#1A1A1E] border border-[#E8E3D8]/15 text-[#E8E3D8]/80 font-mono text-xs tabular-nums hover:border-[#E8E3D8] hover:text-[#E8E3D8] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#E8E3D8]/60" />
                    <span>Desk: {STUDIO_INFO.phoneDisplay}</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Dark-Styled Interactive Studio Locator Map */}
            <div className="bg-[#1A1A1E] border border-[#E8E3D8]/12 overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-[#E8E3D8]/10 text-xs">
                <div className="flex items-center gap-2 font-mono text-[#E8E3D8]/80">
                  <span>Plus Code:</span>
                  <span className="text-[#E8E3D8] font-semibold">{STUDIO_INFO.plusCode}</span>
                </div>
                <button
                  type="button"
                  onClick={handleCopyPlusCode}
                  className="inline-flex items-center gap-1.5 text-[#E8E3D8]/75 hover:text-[#FF2D2D] transition-colors cursor-pointer"
                >
                  {copiedPlusCode ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#FF2D2D]" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Copy Code</span>
                    </>
                  )}
                </button>
              </div>

              {/* Architectural Dark Map Canvas */}
              <div className="relative h-52 sm:h-60 bg-[#0E0E10] overflow-hidden">
                <svg
                  viewBox="0 0 400 220"
                  className="w-full h-full"
                  role="img"
                  aria-label="Map of Zeus Fitness Studio at RV Mall, Bazzar Street, Pudupattinam, Kalpakkam"
                >
                  <defs>
                    <pattern id="mapGrid" width="25" height="25" patternUnits="userSpaceOnUse">
                      <path
                        d="M 25 0 L 0 0 0 25"
                        fill="none"
                        stroke="rgba(232,227,216,0.06)"
                        strokeWidth="0.75"
                      />
                    </pattern>
                  </defs>
                  <rect width="400" height="220" fill="url(#mapGrid)" />

                  <path
                    d="M 0 155 Q 150 120 400 95"
                    fill="none"
                    stroke="rgba(232,227,216,0.18)"
                    strokeWidth="10"
                  />
                  <path
                    d="M 270 0 L 325 220"
                    fill="none"
                    stroke="rgba(232,227,216,0.14)"
                    strokeWidth="7"
                  />
                  <path
                    d="M 80 0 L 125 220"
                    fill="none"
                    stroke="rgba(232,227,216,0.09)"
                    strokeWidth="4"
                  />

                  <text
                    x="44"
                    y="128"
                    fill="rgba(232,227,216,0.45)"
                    fontSize="8.5"
                    fontFamily="monospace"
                    transform="rotate(-9 44 128)"
                  >
                    BAZZAR STREET · PUDUPATTINAM
                  </text>
                  <text
                    x="275"
                    y="45"
                    fill="rgba(232,227,216,0.4)"
                    fontSize="8"
                    fontFamily="monospace"
                    transform="rotate(76 275 45)"
                  >
                    ECR CORRIDOR
                  </text>

                  <rect
                    x="188"
                    y="82"
                    width="36"
                    height="24"
                    fill="#1A1A1E"
                    stroke="rgba(255,45,45,0.65)"
                    strokeWidth="1.2"
                  />
                  <rect
                    x="104"
                    y="114"
                    width="28"
                    height="20"
                    fill="#1A1A1E"
                    stroke="rgba(232,227,216,0.22)"
                    strokeWidth="1"
                  />
                </svg>

                {LANDMARKS.map((landmark) => {
                  const isSelected = landmark.id === selectedLandmarkId;
                  return (
                    <button
                      key={landmark.id}
                      type="button"
                      onClick={() => setSelectedLandmarkId(landmark.id)}
                      style={{ left: `${landmark.x}%`, top: `${landmark.y}%` }}
                      className={`absolute -translate-x-1/2 -translate-y-1/2 px-2 sm:px-2.5 py-1 text-[10px] sm:text-[11px] font-medium transition-transform duration-150 cursor-pointer border whitespace-nowrap ${
                        landmark.primary
                          ? 'bg-[#FF2D2D] text-[#0E0E10] border-[#FF2D2D] font-bold'
                          : isSelected
                          ? 'bg-[#E8E3D8] text-[#0E0E10] border-[#E8E3D8]'
                          : 'bg-[#1A1A1E]/95 text-[#E8E3D8] border-[#E8E3D8]/25 hover:border-[#E8E3D8]'
                      }`}
                    >
                      {landmark.label}
                    </button>
                  );
                })}
              </div>

              <div className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#E8E3D8]/10">
                <div className="text-xs">
                  <span className="block font-semibold text-[#E8E3D8]">
                    {selectedLandmark.label}
                  </span>
                  <span className="text-[#E8E3D8]/65">{selectedLandmark.detail}</span>
                </div>

                <a
                  href={STUDIO_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-[#E8E3D8] text-[#0E0E10] font-bold text-xs uppercase tracking-[0.06em] hover:bg-[#FF2D2D] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right: Quick Trial & WhatsApp Contact Form */}
          <div className="lg:col-span-6 bg-[#1A1A1E] border border-[#E8E3D8]/12 p-5 sm:p-9">
            {submittedData ? (
              <div className="py-6 space-y-6" role="status" aria-live="polite">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF2D2D]">
                  <Check className="w-4 h-4" />
                  <span>
                    {submittedData.deliveryMode === 'cloud_api'
                      ? `Sent to WhatsApp (${STUDIO_INFO.whatsappDisplay})`
                      : 'Inquiry Saved · Ready for WhatsApp'}
                  </span>
                </div>

                <h3 className="font-display text-3xl font-bold uppercase text-[#E8E3D8]">
                  We’re Ready for You, {submittedData.fullName}.
                </h3>

                <p className="text-sm sm:text-base text-[#E8E3D8]/80 leading-relaxed">
                  {submittedData.deliveryMode === 'cloud_api' ? (
                    <>
                      Your details for <strong className="text-[#E8E3D8]">{submittedData.goal}</strong>{' '}
                      (<strong className="text-[#E8E3D8]">{submittedData.workoutTime}</strong>) have
                      been dispatched to our WhatsApp desk at{' '}
                      <strong className="text-[#E8E3D8] font-mono tabular-nums">
                        {STUDIO_INFO.whatsappDisplay}
                      </strong>
                      . You can also open the chat directly below.
                    </>
                  ) : (
                    <>
                      Your booking for <strong className="text-[#E8E3D8]">{submittedData.goal}</strong>{' '}
                      (<strong className="text-[#E8E3D8]">{submittedData.workoutTime}</strong>) is
                      saved on our server. Tap below to send your message straight to our WhatsApp at{' '}
                      <strong className="text-[#E8E3D8] font-mono tabular-nums">
                        {STUDIO_INFO.whatsappDisplay}
                      </strong>
                      .
                    </>
                  )}
                </p>

                {submittedData.message && (
                  <div className="p-4 bg-[#0E0E10] border border-[#E8E3D8]/15 text-xs text-[#E8E3D8]/80 leading-relaxed">
                    <span className="block font-mono text-[#FF2D2D] mb-1">Your Message</span>
                    {submittedData.message}
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row gap-3">
                  <a
                    href={submittedData.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-4 bg-[#FF2D2D] text-[#0E0E10] font-bold text-xs uppercase tracking-[0.08em] hover:bg-[#ff4747] transition-colors sm:whitespace-nowrap text-center"
                  >
                    <MessageCircle className="w-4 h-4 shrink-0" />
                    <span>Send on WhatsApp ({STUDIO_INFO.whatsappDisplay})</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>

                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedData(null);
                      setFullName('');
                      setPhone('');
                      setMessage('');
                    }}
                    className="px-5 py-4 border border-[#E8E3D8]/25 text-[#E8E3D8] text-xs font-semibold uppercase tracking-[0.08em] hover:border-[#E8E3D8] transition-colors cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="pb-4 border-b border-[#E8E3D8]/10">
                  <span className="font-mono text-xs text-[#FF2D2D] block mb-1.5">
                    Complimentary Floor Pass · WhatsApp Desk {STUDIO_INFO.whatsappDisplay}
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#E8E3D8]">
                    Reserve Your Free Trial Session
                  </h3>
                </div>

                {formError && (
                  <div
                    role="alert"
                    className="p-3 bg-[#FF2D2D]/10 border border-[#FF2D2D] text-xs text-[#E8E3D8]"
                  >
                    {formError}
                  </div>
                )}

                <div>
                  <label
                    htmlFor="trial-full-name"
                    className="block text-xs font-medium text-[#E8E3D8]/80 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="trial-full-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g., Karthik Subramanian"
                    className="w-full px-4 py-3 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] placeholder:text-[#E8E3D8]/35 focus:outline-none focus:border-[#FF2D2D] transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="trial-phone"
                    className="block text-xs font-medium text-[#E8E3D8]/80 mb-2"
                  >
                    Phone / WhatsApp Number
                  </label>
                  <input
                    id="trial-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g., 98765 43210"
                    className="w-full px-4 py-3 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm font-mono tabular-nums text-[#E8E3D8] placeholder:text-[#E8E3D8]/35 focus:outline-none focus:border-[#FF2D2D] transition-colors"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="trial-goal"
                      className="block text-xs font-medium text-[#E8E3D8]/80 mb-2"
                    >
                      Fitness Goal
                    </label>
                    <select
                      id="trial-goal"
                      value={goal}
                      onChange={(e) => setGoal(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] focus:outline-none focus:border-[#FF2D2D] transition-colors"
                    >
                      <option value="Weight Loss">Weight Loss</option>
                      <option value="Muscle Gain">Muscle Gain</option>
                      <option value="General Fitness">General Fitness</option>
                      <option value="Personal Training">Personal Training</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="trial-time"
                      className="block text-xs font-medium text-[#E8E3D8]/80 mb-2"
                    >
                      Preferred Workout Time
                    </label>
                    <select
                      id="trial-time"
                      value={workoutTime}
                      onChange={(e) => setWorkoutTime(e.target.value)}
                      className="w-full px-4 py-3 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] focus:outline-none focus:border-[#FF2D2D] transition-colors"
                    >
                      <option value="Morning">Morning (6:00 AM – 11:00 AM)</option>
                      <option value="Evening">Evening (4:00 PM – 10:00 PM)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="trial-message"
                    className="block text-xs font-medium text-[#E8E3D8]/80 mb-2"
                  >
                    Message for WhatsApp (Optional)
                  </label>
                  <textarea
                    id="trial-message"
                    rows={3}
                    maxLength={600}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about membership fees, personal coaching, or your preferred start date..."
                    className="w-full px-4 py-3 bg-[#0E0E10] border border-[#E8E3D8]/20 text-base sm:text-sm text-[#E8E3D8] placeholder:text-[#E8E3D8]/35 focus:outline-none focus:border-[#FF2D2D] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 bg-[#FF2D2D] text-[#0E0E10] font-bold text-sm uppercase tracking-[0.08em] hover:bg-[#ff4747] disabled:opacity-60 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8E3D8]"
                >
                  {isSubmitting ? 'Sending Inquiry...' : 'Start Your Chapter'}
                </button>

                <p className="text-xs text-[#E8E3D8]/55 leading-relaxed">
                  Inquiries route to our studio WhatsApp desk at {STUDIO_INFO.whatsappDisplay}.
                  No upfront payment required.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Quiet Editorial Footer Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#E8E3D8]/55">
          <div>
            © {new Date().getFullYear()} {STUDIO_INFO.name} · Pudupattinam, Kalpakkam
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <a href="#philosophy" className="hover:text-[#E8E3D8] transition-colors">
              Philosophy
            </a>
            <a href="#arsenal" className="hover:text-[#E8E3D8] transition-colors">
              Arsenal
            </a>
            <a href="#membership" className="hover:text-[#E8E3D8] transition-colors">
              Membership
            </a>
            <a
              href={STUDIO_INFO.whatsappHref}
              className="font-mono tabular-nums hover:text-[#E8E3D8]"
            >
              {STUDIO_INFO.whatsappDisplay}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
