import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  FiSend,
  FiMail,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;

const RATE_LIMIT_MS = 30_000; // one submission per 30s per browser session

function validate(fields) {
  const errors = {};
  if (!fields.from_name.trim()) errors.from_name = "Full name is required.";
  if (!fields.from_email.trim()) {
    errors.from_email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.from_email)) {
    errors.from_email = "Enter a valid email address.";
  }
  if (!fields.subject.trim()) errors.subject = "Subject is required.";
  if (!fields.message.trim()) {
    errors.message = "Message is required.";
  } else if (fields.message.trim().length < 10) {
    errors.message = "Message should be at least 10 characters.";
  }
  return errors;
}

export default function Contact() {
  const formRef = useRef(null);
  const lastSubmitRef = useRef(0);

  const [fields, setFields] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success | error
  const [toast, setToast] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFields((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const showToast = (type, message) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (status === "sending") return; // prevent duplicate submissions

    const now = Date.now();
    if (now - lastSubmitRef.current < RATE_LIMIT_MS) {
      showToast(
        "error",
        "You're sending messages too quickly. Please wait a moment and try again."
      );
      return;
    }

    const validationErrors = validate(fields);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!WEB3FORMS_ACCESS_KEY) {
      showToast(
        "error",
        "Web3Forms access key isn't configured yet. Add VITE_WEB3FORMS_ACCESS_KEY to .env."
      );
      return;
    }

    setStatus("sending");
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 12_000);

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        signal: controller.signal,
        body: JSON.stringify({
          access_key: WEB3FORMS_ACCESS_KEY,
          name: fields.from_name,
          email: fields.from_email,
          subject: `Portfolio Contact: ${fields.subject}`,
          Topic: fields.subject,
          message: fields.message,
          from_name: "Aquib Portfolio Contact Form",
        }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        throw new Error(data.message || "Failed to send message");
      }

      lastSubmitRef.current = now;
      setStatus("success");
      showToast("success", "Message sent! I'll get back to you soon.");
      setFields({ from_name: "", from_email: "", subject: "", message: "" });
    } catch {
      setStatus("error");
      showToast("error", "Something went wrong. Please try again shortly.");
    } finally {
      clearTimeout(timeoutId);
      setTimeout(() => setStatus("idle"), 1200);
    }
  };

  const fieldConfig = [
    { name: "from_name", label: "Full Name", type: "text" },
    { name: "from_email", label: "Email Address", type: "email" },
    { name: "subject", label: "Subject", type: "text" },
  ];

  return (
    <section id="contact" className="section-padding relative">
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center"
        >
          <h2 className="font-display text-3xl font-bold tracking-tight [background-image:none] sm:text-4xl">
            <span className="text-white">Contact</span>{" "}
            <span className="text-sky-400">Me</span>
          </h2>
          <div className="mx-auto mt-3 h-1 w-14 rounded-full bg-sky-400" />
        </motion.div>

        <div className="mx-auto max-w-3xl">
          <div className="rounded-2xl bg-gradient-to-br from-cyan-500/20 via-white/10 to-violet-500/20 p-[1px]">
            {/* Form */}
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl bg-[#07090e]/95 p-6 sm:p-8"
            >
              <div className="mb-6 border-b border-white/10 pb-5">
                <h3 className="font-display text-lg font-semibold text-white">
                  Send a Message
                </h3>
                <p className="mt-1 text-sm text-slate-400">
                  Have an opportunity, collaboration, or question? Drop a note below.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {fieldConfig.map((f) => (
                  <div
                    key={f.name}
                    className={f.name === "subject" ? "sm:col-span-2" : ""}
                  >
                    <label
                      htmlFor={f.name}
                      className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
                    >
                      {f.label}
                    </label>
                    <input
                      id={f.name}
                      name={f.name}
                      type={f.type}
                      value={fields[f.name]}
                      onChange={handleChange}
                      className={`w-full rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 ${
                        errors[f.name] ? "border-red-500/60" : "border-white/10"
                      }`}
                      placeholder={`Your ${f.label.toLowerCase()}`}
                    />
                    {errors[f.name] && (
                      <p className="mt-1.5 text-xs text-red-400">{errors[f.name]}</p>
                    )}
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-slate-400"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={fields.message}
                    onChange={handleChange}
                    className={`w-full resize-none rounded-lg border bg-white/[0.03] px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-cyan-400/60 focus:ring-2 focus:ring-cyan-400/20 ${
                      errors.message ? "border-red-500/60" : "border-white/10"
                    }`}
                    placeholder="Tell me about the opportunity or project..."
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
                  )}
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <a
                  href="mailto:mdaquibkhan1133@gmail.com"
                  className="inline-flex w-fit items-center gap-2 rounded-lg border border-white/10 bg-white/[0.03] px-3.5 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <FiMail className="h-3.5 w-3.5 text-cyan-400" />
                  <span>mdaquibkhan1133@gmail.com</span>
                </a>
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className="btn-green inline-flex w-full items-center justify-center gap-2 rounded-md border border-[#62BA1B] bg-[#3F8E00] px-6 py-3 text-sm font-semibold text-white transition-colors duration-200 hover:bg-[#47a000] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-4 w-4 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <FiSend /> Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Toast */}
      {toast && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 30 }}
          className={`fixed bottom-6 left-1/2 z-[999] flex -translate-x-1/2 items-center gap-2 rounded-full px-5 py-3 text-sm font-medium text-white shadow-premium ${
            toast.type === "success" ? "bg-emerald-600" : "bg-red-600"
          }`}
        >
          {toast.type === "success" ? <FiCheckCircle /> : <FiAlertCircle />}
          {toast.message}
        </motion.div>
      )}
    </section>
  );
}
