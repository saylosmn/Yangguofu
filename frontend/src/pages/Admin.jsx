import { useCallback, useEffect, useState } from "react";
import { motion } from "framer-motion";
import axios from "axios";
import { toast } from "sonner";
import { Loader2, LogOut, RefreshCw, Phone, Inbox, Check, CheckCheck } from "lucide-react";

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

const inputCls =
  "h-12 w-full rounded-none border border-black/20 bg-transparent px-4 text-sm outline-none transition-colors duration-300 focus:border-void placeholder:text-[#999]";

const TYPE_LABEL = { takeaway: "Takeaway · Авч явах", "dine-in": "Dine-in · Сууж идэх" };

const STATUS_STYLE = {
  new: "border-white/25 text-bone/70",
  confirmed: "border-chili bg-chili text-bone",
  done: "border-white/10 bg-white/10 text-bone/50",
};

export default function Admin() {
  const [auth, setAuth] = useState(null);
  const [orders, setOrders] = useState([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const loadOrders = useCallback(async () => {
    setLoadingOrders(true);
    try {
      const { data } = await axios.get(`${API}/preorders`, { withCredentials: true });
      setOrders(data);
    } catch {
      toast.error("Could not load orders.");
    } finally {
      setLoadingOrders(false);
    }
  }, []);

  useEffect(() => {
    axios
      .get(`${API}/auth/me`, { withCredentials: true })
      .then(({ data }) => setAuth(data))
      .catch(() => setAuth(false));
  }, []);

  useEffect(() => {
    if (auth) loadOrders();
  }, [auth, loadOrders]);

  const login = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const { data } = await axios.post(
        `${API}/auth/login`,
        { email, password },
        { withCredentials: true }
      );
      setAuth(data);
      toast.success("Welcome back.");
    } catch (err) {
      const d = err.response?.data?.detail;
      toast.error(typeof d === "string" ? d : "Login failed.");
    } finally {
      setBusy(false);
    }
  };

  const logout = async () => {
    await axios.post(`${API}/auth/logout`, {}, { withCredentials: true });
    setAuth(false);
    setOrders([]);
  };

  const setStatus = async (id, status) => {
    try {
      const { data } = await axios.patch(
        `${API}/preorders/${id}/status`,
        { status },
        { withCredentials: true }
      );
      setOrders((prev) => prev.map((o) => (o.id === id ? data : o)));
    } catch {
      toast.error("Could not update the order.");
    }
  };

  if (auth === null) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void" data-testid="admin-loading">
        <Loader2 className="h-6 w-6 animate-spin text-bone" />
      </div>
    );
  }

  if (auth === false) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-void px-6" data-testid="admin-login-page">
        <motion.form
          onSubmit={login}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-sm border border-white/15 p-8"
          data-testid="admin-login-form"
        >
          <p className="mb-2 text-xs tracking-[0.35em] text-chili uppercase">Yangguofu Malatang</p>
          <h1 className="mb-8 font-serif text-3xl font-light text-bone">Owner sign in</h1>
          <div className="space-y-4">
            <input
              className={`${inputCls} border-white/20 text-bone focus:border-bone`}
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              data-testid="admin-email-input"
            />
            <input
              className={`${inputCls} border-white/20 text-bone focus:border-bone`}
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              data-testid="admin-password-input"
            />
          </div>
          <button
            type="submit"
            disabled={busy}
            data-testid="admin-login-button"
            className="mt-8 flex h-12 w-full items-center justify-center gap-2 bg-chili text-xs font-medium tracking-[0.25em] text-bone uppercase transition-colors duration-300 hover:bg-chiliDark disabled:opacity-60"
          >
            {busy && <Loader2 className="h-4 w-4 animate-spin" />}
            {busy ? "Signing in..." : "Sign in"}
          </button>
          <a href="/" className="mt-6 block text-center text-xs tracking-widest text-bone/40 uppercase transition-colors hover:text-bone" data-testid="admin-back-link">
            Back to site
          </a>
        </motion.form>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-void px-6 py-12 text-bone md:px-12" data-testid="admin-dashboard">
      <header className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs tracking-[0.35em] text-chili uppercase">Yangguofu Malatang</p>
          <h1 className="font-serif text-4xl font-light tracking-tight md:text-5xl">Pre-orders</h1>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadOrders}
            data-testid="admin-refresh-button"
            className="flex items-center gap-2 border border-white/20 px-5 py-3 text-xs tracking-widest uppercase transition-colors duration-300 hover:border-bone"
          >
            <RefreshCw className={`h-3.5 w-3.5 ${loadingOrders ? "animate-spin" : ""}`} /> Refresh
          </button>
          <button
            onClick={logout}
            data-testid="admin-logout-button"
            className="flex items-center gap-2 bg-chili px-5 py-3 text-xs tracking-widest uppercase transition-colors duration-300 hover:bg-chiliDark"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </header>

      {orders.length === 0 && !loadingOrders && (
        <div className="flex flex-col items-center gap-4 border border-white/10 py-24 text-bone/40" data-testid="orders-empty">
          <Inbox className="h-8 w-8" />
          <p className="text-sm tracking-widest uppercase">No pre-orders yet</p>
        </div>
      )}

      <div className="space-y-px border border-white/10 bg-white/10" data-testid="orders-list">
        {orders.map((o, i) => (
          <motion.div
            key={o.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.05 }}
            className="grid grid-cols-1 gap-4 bg-void p-6 md:grid-cols-12 md:items-center"
            data-testid={`order-card-${i}`}
          >
            <div className="md:col-span-3">
              <p className="font-serif text-2xl">{o.name}</p>
              <a href={`tel:${o.phone}`} className="mt-1 flex items-center gap-2 text-sm text-chili transition-colors hover:text-bone" data-testid={`order-phone-${i}`}>
                <Phone className="h-3.5 w-3.5" /> {o.phone}
              </a>
            </div>
            <div className="text-sm text-bone/70 md:col-span-3">
              <p>{TYPE_LABEL[o.order_type] || o.order_type}</p>
              <p className="mt-1">{o.guests} guest{o.guests > 1 ? "s" : ""}{o.time ? ` · ${o.time}` : ""}</p>
            </div>
            <p className="text-sm italic text-bone/50 md:col-span-3">{o.note || "—"}</p>
            <div className="flex flex-wrap items-center gap-3 md:col-span-3 md:justify-end" data-testid={`order-status-${i}`}>
              <span className={`border px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase ${STATUS_STYLE[o.status] || STATUS_STYLE.new}`}>
                {o.status || "new"}
              </span>
              {(o.status || "new") === "new" && (
                <button
                  onClick={() => setStatus(o.id, "confirmed")}
                  data-testid={`order-confirm-${i}`}
                  className="flex items-center gap-1.5 bg-chili px-4 py-2 text-[10px] tracking-[0.2em] text-bone uppercase transition-colors duration-300 hover:bg-chiliDark"
                >
                  <Check className="h-3.5 w-3.5" /> Confirm
                </button>
              )}
              {o.status === "confirmed" && (
                <button
                  onClick={() => setStatus(o.id, "done")}
                  data-testid={`order-done-${i}`}
                  className="flex items-center gap-1.5 border border-white/25 px-4 py-2 text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 hover:border-bone"
                >
                  <CheckCheck className="h-3.5 w-3.5" /> Done
                </button>
              )}
              <span className="text-[10px] tracking-widest text-bone/40 uppercase">
                {new Date(o.created_at).toLocaleString()}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
