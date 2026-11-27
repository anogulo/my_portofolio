import { FormEvent, useEffect, useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  MessageSquare,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface ContactSectionProps {
  prefilledSubject?: string;
}

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export default function ContactSection({ prefilledSubject = '' }: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    email: '',
    subject: prefilledSubject,
    message: '',
  });
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        subject: `Diskusi Proyek: ${prefilledSubject}`,
      }));
      setIsSubmitted(false);
    }
  }, [prefilledSubject]);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = form.name.trim();
    const trimmedEmail = form.email.trim();
    const trimmedSubject = form.subject.trim();
    const trimmedMessage = form.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setErrorMessage('Mohon lengkapi nama, alamat email, subjek, dan isi pesan Anda.');
      return;
    }

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);
    if (!emailValid) {
      setErrorMessage('Format alamat email belum valid. Periksa kembali penulisan email Anda.');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 450);
  };

  const handleResetForm = () => {
    setForm({
      name: '',
      email: '',
      subject: '',
      message: '',
    });
    setErrorMessage(null);
    setIsSubmitted(false);
  };

  return (
    <section
      id="contact"
      className="bg-[#F4F7FB] transition-colors duration-200 dark:bg-[#070A10]"
    >
      <div className="mx-auto max-w-6xl px-6 py-20 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left column: Direct contact info & social links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <p className="inline-flex items-center gap-2 text-sm font-medium text-sky-700 dark:text-cyan-400">
              <MessageSquare className="h-4 w-4" aria-hidden="true" />
              Kontak & Lokasi
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-slate-900 dark:text-slate-50 sm:text-4xl text-balance">
              Mari berdiskusi seputar proyek hardware & otomasi.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
              Terbuka untuk kolaborasi riset Teknik Elektro, pengembangan prototipe IoT/PCB,
              magang industri, maupun diskusi teknis pemrograman embedded dan PLC.
            </p>

            {/* Interactive contact rows */}
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between gap-4 rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs transition-colors hover:border-sky-600/40 dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none dark:hover:border-cyan-500/40">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex min-w-0 items-center gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 rounded-sm"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50 text-sky-700 dark:border-slate-800 dark:bg-[#090D15] dark:text-cyan-400">
                    <Mail className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">Email</p>
                    <p className="truncate font-mono text-sm font-medium text-slate-900 dark:text-slate-100">
                      {PROFILE.email}
                    </p>
                  </div>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Salin alamat email"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-sky-600/50 hover:text-sky-700 dark:border-slate-700 dark:bg-[#090D15] dark:text-slate-300 dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                >
                  {copiedEmail ? (
                    <>
                      <Check
                        className="h-3.5 w-3.5 text-emerald-700 dark:text-emerald-400"
                        aria-hidden="true"
                      />
                      <span className="text-emerald-700 dark:text-emerald-300">Tersalin</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Salin</span>
                    </>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white p-4 shadow-xs dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-sky-200/80 bg-sky-50 text-sky-700 dark:border-slate-800 dark:bg-[#090D15] dark:text-cyan-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Lokasi</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    {PROFILE.location}
                  </p>
                </div>
              </div>
            </div>

            {/* GitHub & LinkedIn links */}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16 }}
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-sky-600/50 hover:text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-slate-200 dark:shadow-none dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
                GitHub
              </motion.a>

              <motion.a
                whileHover={{ y: -2 }}
                transition={{ duration: 0.16 }}
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 shadow-xs transition-colors hover:border-sky-600/50 hover:text-sky-700 dark:border-slate-800 dark:bg-[#0E1420] dark:text-slate-200 dark:shadow-none dark:hover:border-cyan-500/50 dark:hover:text-cyan-300 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
              >
                <Linkedin className="h-4 w-4" aria-hidden="true" />
                LinkedIn
              </motion.a>
            </div>
          </motion.div>

          {/* Right column: Interactive Contact Form */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-slate-200/90 bg-white p-6 shadow-xs dark:border-slate-800 dark:bg-[#0E1420] dark:shadow-none sm:p-8">
              {isSubmitted ? (
                <div className="py-8 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:border-emerald-500/40 dark:text-emerald-400">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-semibold text-slate-900 dark:text-slate-100">
                    Pesan Siap Dikirim
                  </h3>
                  <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                    Terima kasih,{' '}
                    <span className="font-medium text-slate-900 dark:text-slate-200">
                      {form.name}
                    </span>
                    . Pesan Anda dengan subjek{' '}
                    <span className="font-medium text-slate-900 dark:text-slate-200">
                      "{form.subject}"
                    </span>{' '}
                    telah tercatat. Anda juga dapat mengirim langsung melalui klien email Anda.
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
                    <a
                      href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                        form.subject
                      )}&body=${encodeURIComponent(
                        `Halo Anotona,\n\nNama: ${form.name}\nEmail: ${form.email}\n\n${form.message}`
                      )}`}
                      className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-sky-700 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Buka Aplikasi Email
                    </a>
                    <button
                      type="button"
                      onClick={handleResetForm}
                      className="rounded-lg border border-slate-300 px-4 py-2.5 text-xs font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900 dark:border-slate-700 dark:text-slate-300 dark:hover:border-slate-500 dark:hover:text-white cursor-pointer"
                    >
                      Kirim Pesan Lain
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.name}
                        onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                        placeholder="Masukkan nama Anda"
                        required
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#070A10] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-[#070A10]"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                      >
                        Alamat Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="nama@contoh.com"
                        required
                        className="mt-2 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#070A10] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-[#070A10]"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Subjek
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                      placeholder="Contoh: Kolaborasi Proyek IoT / Magang Teknik Elektro"
                      required
                      className="mt-2 w-full rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#070A10] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-[#070A10]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-slate-700 dark:text-slate-300"
                    >
                      Pesan
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                      placeholder="Tuliskan kebutuhan proyek, pertanyaan teknis, atau informasi kerja sama..."
                      required
                      className="mt-2 w-full resize-y rounded-lg border border-slate-300 bg-[#F8FAFC] px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 transition-colors focus:border-sky-600 focus:bg-white focus:outline-none dark:border-slate-700/80 dark:bg-[#070A10] dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-cyan-400 dark:focus:bg-[#070A10]"
                    />
                  </div>

                  {errorMessage && (
                    <div
                      role="alert"
                      className="flex items-start gap-2.5 rounded-lg border border-rose-500/40 bg-rose-50 px-4 py-3 text-xs text-rose-800 dark:bg-rose-500/10 dark:text-rose-200"
                    >
                      <AlertCircle
                        className="mt-0.5 h-4 w-4 shrink-0 text-rose-600 dark:text-rose-400"
                        aria-hidden="true"
                      />
                      <span>{errorMessage}</span>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <p className="text-xs text-slate-500 dark:text-slate-500">
                      Balasan langsung ke{' '}
                      <span className="font-mono text-slate-600 dark:text-slate-400">
                        {PROFILE.email}
                      </span>
                    </p>

                    <motion.button
                      type="submit"
                      disabled={isSubmitting}
                      whileHover={{ y: -1 }}
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      {isSubmitting ? 'Mengirim...' : 'Kirim Pesan'}
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
