import { useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "h-12 w-full rounded-none border border-black/20 bg-transparent px-4 text-sm outline-none transition-colors duration-300 focus:border-void placeholder:text-[#999]";

export default function Booking() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    order_type: "takeaway",
    guests: 1,
    time: "",
    note: "",
  });
  const [sending, setSending] = useState(false);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) {
      toast.error("Please add your name and phone number.");
      return;
    }
    setSending(true);
    try {
      await axios.post(`${API}/preorders`, { ...form, guests: Number(form.guests) || 1 });
      toast.success("Order received! We'll call you to confirm.");
      setForm({ name: "", phone: "", order_type: "takeaway", guests: 1, time: "", note: "" });
    } catch {
      toast.error("Something went wrong — please call 9449 1913 instead.");
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="preorder" data-testid="booking-section" className="border-t border-black/10 bg-bone px-6 py-24 md:px-12 md:py-36">
      <div className="grid grid-cols-1 gap-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.9 }}
          >
            <p className="mb-4 text-xs tracking-[0.35em] text-chili uppercase">Pre-order & Book</p>
            <h2 className="font-serif text-4xl font-light leading-tight tracking-tight md:text-6xl">
              Skip the wait.
              <br />
              <em className="not-italic font-semibold text-chili">We’ll have it ready.</em>
            </h2>
            <p className="mt-8 max-w-md text-sm leading-relaxed text-[#555]">
              Tell us when you're coming or when you'd like to pick up. We'll
              confirm by phone — or just call us directly at{" "}
              <a href="tel:94491913" className="text-chili underline-offset-4 hover:underline" data-testid="booking-call-link">
                9449 1913
              </a>
              .
            </p>
          </motion.div>
        </div>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, delay: 0.15 }}
          className="space-y-6 md:col-span-7"
          data-testid="preorder-form"
        >
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <input
              className={inputCls}
              placeholder="Your name"
              value={form.name}
              onChange={set("name")}
              data-testid="preorder-name-input"
            />
            <input
              className={inputCls}
              placeholder="Phone number"
              value={form.phone}
              onChange={set("phone")}
              data-testid="preorder-phone-input"
            />
          </div>

          <div className="flex gap-px border border-black/20" data-testid="preorder-type-toggle">
            {["takeaway", "dine-in"].map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setForm((f) => ({ ...f, order_type: t }))}
                data-testid={`preorder-type-${t}`}
                className={`h-12 flex-1 text-xs tracking-[0.25em] uppercase transition-colors duration-300 ${
                  form.order_type === t ? "bg-void text-bone" : "bg-transparent text-[#555] hover:bg-black/5"
                }`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            <input
              className={inputCls}
              type="number"
              min="1"
              max="30"
              placeholder="Guests"
              value={form.guests}
              onChange={set("guests")}
              data-testid="preorder-guests-input"
            />
            <input
              className={inputCls}
              type="time"
              value={form.time}
              onChange={set("time")}
              data-testid="preorder-time-input"
            />
          </div>

          <textarea
            className={`${inputCls} h-28 py-3`}
            placeholder="Anything else? (spice level, allergies...)"
            value={form.note}
            onChange={set("note")}
            data-testid="preorder-note-input"
          />

          <button
            type="submit"
            disabled={sending}
            data-testid="preorder-submit-button"
            className="flex h-14 w-full items-center justify-center gap-2 bg-chili text-sm font-medium tracking-[0.25em] text-bone uppercase transition-colors duration-300 hover:bg-chiliDark disabled:opacity-60"
          >
            {sending && <Loader2 className="h-4 w-4 animate-spin" />}
            {sending ? "Sending..." : "Send pre-order"}
          </button>
        </motion.form>
      </div>
    </section>
  );
}
