"use client";
import { useState } from "react";

// ─── DESIGN TOKENS ─────────────────────────────────────────────
const C = {
  navy: "#0F1F3D",
  navyMid: "#1A3260",
  blue: "#1E5FC2",
  accent: "#00A8D6",
  accentGlow: "rgba(0,168,214,0.14)",
  green: "#0D9E6B",
  greenBg: "rgba(13,158,107,0.10)",
  yellow: "#D97706",
  yellowBg: "rgba(217,119,6,0.10)",
  purple: "#7C3AED",
  purpleBg: "rgba(124,58,237,0.10)",
  red: "#DC2626",
  redBg: "rgba(220,38,38,0.09)",
  sky: "#0EA5E9",
  skyBg: "rgba(14,165,233,0.10)",
  surface: "#F4F7FF",
  card: "#FFFFFF",
  border: "#DDE4F5",
  muted: "#64748B",
  text: "#0F172A",
};

const STATUS = {
  "Not Contacted": { color: C.muted, bg: "#F1F5F9" },
  Contacted: { color: C.purple, bg: C.purpleBg },
  "Meeting Set": { color: C.yellow, bg: C.yellowBg },
  Onboarding: { color: C.sky, bg: C.skyBg },
  Live: { color: C.green, bg: C.greenBg },
  Declined: { color: C.red, bg: C.redBg },
};

// ─── SEED DATA ─────────────────────────────────────────────────
const INIT_PAY = {
  optA_sdr_flat: 150,
  optA_amb_flat: 75,
  optA_dual_flat: 225,
  optA_sdr_pct: 1.5,
  optA_amb_pct: 1.0,
  optA_dual_pct: 2.5,
  optB_sdr_pct: 2.5,
  optB_amb_pct: 1.5,
  optB_dual_pct: 3.5,
  avg_order_value: 200,
};

const INIT_USERS = [
  { id: "u1", name: "Maureen Mutio", role: "sdr", pay_structure: "B" },
  { id: "u2", name: "Carlos Rivera", role: "ambassador", pay_structure: "B" },
  { id: "u3", name: "Jasmine Cole", role: "ambassador", pay_structure: "A" },
];

const INIT_TERRITORIES = [
  {
    id: "t1",
    city: "Miami",
    state: "FL",
    sdr_id: "u1",
    amb_id: "u2",
    status: "Active",
  },
  {
    id: "t2",
    city: "Nashville",
    state: "TN",
    sdr_id: "u1",
    amb_id: null,
    status: "Active",
  },
  {
    id: "t3",
    city: "Scottsdale",
    state: "AZ",
    sdr_id: null,
    amb_id: "u3",
    status: "Pending",
  },
  {
    id: "t4",
    city: "Denver",
    state: "CO",
    sdr_id: "u1",
    amb_id: null,
    status: "Active",
  },
];

const INIT_CLINICS = [
  {
    id: "c1",
    name: "Glow Medspa",
    city: "Miami",
    state: "FL",
    territory_id: "t1",
    contact: "Dr. Sandra Vega",
    phone: "(305) 881-2200",
    hasMD: true,
    hasNurses: true,
    status: "Live",
    sdr_notes: "Signed 6/12. MD on staff. Priority hub.",
    amb_notes: "Introduced via referral from local event.",
    added_by: "u1",
    monthly_orders: 38,
    enterprise_id: "ENT-001",
  },
  {
    id: "c2",
    name: "Revive Wellness Studio",
    city: "Miami",
    state: "FL",
    territory_id: "t1",
    contact: "Maria Chen",
    phone: "(305) 774-9910",
    hasMD: false,
    hasNurses: false,
    status: "Onboarding",
    sdr_notes: "Attorney reviewed. Agreement executed.",
    amb_notes: "Carlos attended signing meeting.",
    added_by: "u1",
    monthly_orders: 0,
    enterprise_id: "",
  },
  {
    id: "c3",
    name: "Aria Aesthetics",
    city: "Miami",
    state: "FL",
    territory_id: "t1",
    contact: "Dr. Paul Osei",
    phone: "(305) 520-4411",
    hasMD: true,
    hasNurses: true,
    status: "Meeting Set",
    sdr_notes: "Follow-up call booked for Friday.",
    amb_notes: "Carlos doing walk-in intro Tuesday.",
    added_by: "u1",
    monthly_orders: 0,
    enterprise_id: "",
  },
  {
    id: "c4",
    name: "Pulse IV Lounge",
    city: "Nashville",
    state: "TN",
    territory_id: "t2",
    contact: "Tony Wallace",
    phone: "(615) 200-3345",
    hasMD: false,
    hasNurses: true,
    status: "Live",
    sdr_notes: "Using Regional MD Program. Active.",
    amb_notes: "",
    added_by: "u1",
    monthly_orders: 22,
    enterprise_id: "ENT-004",
  },
  {
    id: "c5",
    name: "Lumina Wellness",
    city: "Nashville",
    state: "TN",
    territory_id: "t2",
    contact: "Ashley Park",
    phone: "(615) 448-1122",
    hasMD: false,
    hasNurses: false,
    status: "Contacted",
    sdr_notes: "Left VM. Text sent.",
    amb_notes: "",
    added_by: "u1",
    monthly_orders: 0,
    enterprise_id: "",
  },
  {
    id: "c6",
    name: "Form + Function Clinic",
    city: "Denver",
    state: "CO",
    territory_id: "t4",
    contact: "Dr. James Ricci",
    phone: "(720) 310-8830",
    hasMD: true,
    hasNurses: true,
    status: "Live",
    sdr_notes: "Strong partner. Altitude market angle.",
    amb_notes: "",
    added_by: "u1",
    monthly_orders: 17,
    enterprise_id: "ENT-006",
  },
  {
    id: "c7",
    name: "Skin Theory Denver",
    city: "Denver",
    state: "CO",
    territory_id: "t4",
    contact: "Nicole Bauer",
    phone: "(720) 559-2210",
    hasMD: false,
    hasNurses: false,
    status: "Not Contacted",
    sdr_notes: "",
    amb_notes: "",
    added_by: "u1",
    monthly_orders: 0,
    enterprise_id: "",
  },
];

// ─── HELPERS ──────────────────────────────────────────────────
function userName(users, id) {
  const u = users.find((u) => u.id === id);
  return u ? u.name : "—";
}

function calcPay(clinics, userId, users, paySettings) {
  const user = users.find((u) => u.id === userId);
  if (!user) return 0;
  const isDual = user.role === "sdr_ambassador";
  const liveClinics = clinics.filter(
    (c) => c.status === "Live" && c.monthly_orders > 0,
  );
  const myClinics = liveClinics.filter((c) =>
    user.role === "sdr" || isDual
      ? c.added_by === userId ||
        c.territory_id === getTerritoryId(userId, "sdr")
      : false,
  );
  const ambClinics = liveClinics.filter((c) => {
    // ambassador earns on all live clinics in their territory
    return true; // simplified for mock — in real app filter by territory
  });
  const p = paySettings;
  const rev = (cl) =>
    cl.reduce((s, c) => s + c.monthly_orders * p.avg_order_value, 0);

  if (user.pay_structure === "A") {
    if (user.role === "sdr") return rev(liveClinics) * (p.optA_sdr_pct / 100);
    if (user.role === "ambassador")
      return rev(liveClinics) * (p.optA_amb_pct / 100);
  }
  if (user.role === "sdr") return rev(liveClinics) * (p.optB_sdr_pct / 100);
  if (user.role === "ambassador")
    return rev(liveClinics) * (p.optB_amb_pct / 100);
  return 0;
}

function getTerritoryId(userId, role) {
  return null;
}

// ─── UI PRIMITIVES ────────────────────────────────────────────
function Badge({ status }) {
  const s = STATUS[status] || STATUS["Not Contacted"];
  return (
    <span
      style={{
        background: s.bg,
        color: s.color,
        padding: "3px 11px",
        borderRadius: 20,
        fontSize: 11,
        fontWeight: 700,
        whiteSpace: "nowrap",
      }}
    >
      {status}
    </span>
  );
}

function Card({ children, style = {} }) {
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: "22px 26px",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

function StatCard({ label, value, sub, accent, icon }) {
  return (
    <div
      style={{
        background: C.card,
        border: `1px solid ${C.border}`,
        borderRadius: 14,
        padding: "20px 22px",
        minWidth: 0,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          marginBottom: 8,
        }}
      >
        {icon && <span style={{ fontSize: 18 }}>{icon}</span>}
        <span
          style={{
            fontSize: 11,
            color: C.muted,
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.07em",
          }}
        >
          {label}
        </span>
      </div>
      <div
        style={{
          fontSize: 28,
          fontWeight: 800,
          color: accent || C.text,
          lineHeight: 1,
          marginBottom: 4,
        }}
      >
        {value}
      </div>
      {sub && <div style={{ fontSize: 12, color: C.muted }}>{sub}</div>}
    </div>
  );
}

function Sec({ children }) {
  return (
    <div
      style={{
        fontSize: 11,
        fontWeight: 800,
        color: C.muted,
        textTransform: "uppercase",
        letterSpacing: "0.08em",
        marginBottom: 14,
      }}
    >
      {children}
    </div>
  );
}

function Tbl({ headers, widths, rows }) {
  return (
    <div style={{ overflowX: "auto" }}>
      <table
        style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
      >
        <thead>
          <tr style={{ background: C.navy }}>
            {headers.map((h, i) => (
              <th
                key={i}
                style={{
                  padding: "10px 14px",
                  textAlign: "left",
                  color: "#fff",
                  fontWeight: 700,
                  fontSize: 11,
                  textTransform: "uppercase",
                  letterSpacing: "0.05em",
                  whiteSpace: "nowrap",
                  width: widths?.[i],
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={i}
              style={{
                background: i % 2 === 0 ? C.card : C.surface,
                borderBottom: `1px solid ${C.border}`,
              }}
            >
              {row.map((cell, j) => (
                <td
                  key={j}
                  style={{ padding: "11px 14px", verticalAlign: "middle" }}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function Input({ label, value, onChange, placeholder, type = "text", small }) {
  return (
    <div>
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: C.muted,
            marginBottom: 5,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder || label}
        style={{
          width: "100%",
          border: `1px solid ${C.border}`,
          borderRadius: 8,
          padding: small ? "6px 10px" : "9px 12px",
          fontSize: 13,
          outline: "none",
          boxSizing: "border-box",
          background: "#fff",
        }}
      />
    </div>
  );
}

function Select({ label, value, onChange, options }) {
  return (
    <div>
      {label && (
        <div
          style={{
            fontSize: 11,
            fontWeight: 700,
            color: C.muted,
            marginBottom: 5,
            textTransform: "uppercase",
            letterSpacing: "0.05em",
          }}
        >
          {label}
        </div>
      )}
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        style={{
          width: "100%",
          border: `1px solid ${C.border}`,
          borderRadius: 8,
          padding: "9px 12px",
          fontSize: 13,
          background: "#fff",
        }}
      >
        {options.map((o) => (
          <option key={o.value || o} value={o.value || o}>
            {o.label || o}
          </option>
        ))}
      </select>
    </div>
  );
}

function Btn({ children, onClick, variant = "primary", small }) {
  const styles = {
    primary: { background: C.blue, color: "#fff", border: "none" },
    ghost: {
      background: C.surface,
      color: C.muted,
      border: `1px solid ${C.border}`,
    },
    danger: { background: C.redBg, color: C.red, border: `1px solid ${C.red}` },
    success: {
      background: C.greenBg,
      color: C.green,
      border: `1px solid ${C.green}`,
    },
  };
  return (
    <button
      onClick={onClick}
      style={{
        ...styles[variant],
        borderRadius: 8,
        padding: small ? "6px 14px" : "9px 20px",
        fontWeight: 700,
        fontSize: small ? 12 : 13,
        cursor: "pointer",
        whiteSpace: "nowrap",
      }}
    >
      {children}
    </button>
  );
}

function InfoBox({ children, color = C.accent, bg = C.accentGlow }) {
  return (
    <div
      style={{
        background: bg,
        border: `1px solid ${color}`,
        borderRadius: 10,
        padding: "12px 16px",
        fontSize: 13,
        color: C.text,
        lineHeight: 1.6,
      }}
    >
      {children}
    </div>
  );
}

// ─── ADMIN VIEW ───────────────────────────────────────────────
function AdminView({
  territories,
  setTerritories,
  clinics,
  setClinics,
  users,
  setUsers,
  paySettings,
  setPaySettings,
}) {
  const [tab, setTab] = useState("territories");
  const [showNewTerritory, setShowNewTerritory] = useState(false);
  const [newT, setNewT] = useState({
    city: "",
    state: "",
    sdr_id: "",
    amb_id: "",
  });
  const [editPay, setEditPay] = useState(false);
  const [draftPay, setDraftPay] = useState(paySettings);

  const liveClinics = clinics.filter((c) => c.status === "Live");
  const totalRev = liveClinics.reduce(
    (s, c) => s + c.monthly_orders * paySettings.avg_order_value,
    0,
  );

  function addTerritory() {
    if (!newT.city || !newT.state) return;
    setTerritories((p) => [
      ...p,
      {
        id: "t" + Date.now(),
        ...newT,
        sdr_id: newT.sdr_id || null,
        amb_id: newT.amb_id || null,
        status: "Pending",
      },
    ]);
    setNewT({ city: "", state: "", sdr_id: "", amb_id: "" });
    setShowNewTerritory(false);
  }

  function savePay() {
    setPaySettings(draftPay);
    setEditPay(false);
  }

  const tabs = [
    { id: "territories", label: "Territories" },
    { id: "clinics", label: "All Clinics" },
    { id: "users", label: "Users" },
    { id: "pay", label: "Pay Settings" },
  ];

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>
            Admin Dashboard
          </div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>
            Territory management · Field team oversight · Pay configuration
          </div>
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <StatCard
          icon="📍"
          label="Active Territories"
          value={territories.filter((t) => t.status === "Active").length}
          sub="cities assigned"
        />
        <StatCard
          icon="🏥"
          label="Live Clinics"
          value={liveClinics.length}
          sub="generating orders"
          accent={C.green}
        />
        <StatCard
          icon="📡"
          label="Est. Monthly Rev"
          value={`$${totalRev.toLocaleString()}`}
          sub="from Enterprise feed"
          accent={C.blue}
        />
        <StatCard
          icon="👥"
          label="Field Team"
          value={users.length}
          sub={`${users.filter((u) => u.role === "sdr").length} SDR · ${users.filter((u) => u.role === "ambassador").length} Ambassador`}
        />
      </div>

      {/* Sub nav */}
      <div
        style={{
          display: "flex",
          gap: 4,
          marginBottom: 20,
          borderBottom: `2px solid ${C.border}`,
          paddingBottom: 0,
        }}
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            style={{
              background: "none",
              border: "none",
              padding: "10px 18px",
              fontWeight: 700,
              fontSize: 13,
              cursor: "pointer",
              color: tab === t.id ? C.blue : C.muted,
              borderBottom:
                tab === t.id ? `2px solid ${C.blue}` : "2px solid transparent",
              marginBottom: -2,
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TERRITORIES TAB */}
      {tab === "territories" && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 14,
            }}
          >
            <Btn onClick={() => setShowNewTerritory(true)}>
              + Assign Territory
            </Btn>
          </div>

          {showNewTerritory && (
            <Card
              style={{
                marginBottom: 16,
                borderColor: C.accent,
                boxShadow: `0 0 0 3px ${C.accentGlow}`,
              }}
            >
              <Sec>New Territory Assignment</Sec>
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 1fr 1fr 1fr",
                  gap: 12,
                  marginBottom: 14,
                }}
              >
                <Input
                  label="City"
                  value={newT.city}
                  onChange={(v) => setNewT((p) => ({ ...p, city: v }))}
                />
                <Input
                  label="State"
                  value={newT.state}
                  onChange={(v) => setNewT((p) => ({ ...p, state: v }))}
                  placeholder="e.g. FL"
                />
                <Select
                  label="SDR"
                  value={newT.sdr_id}
                  onChange={(v) => setNewT((p) => ({ ...p, sdr_id: v }))}
                  options={[
                    { value: "", label: "Unassigned" },
                    ...users
                      .filter((u) => u.role === "sdr")
                      .map((u) => ({ value: u.id, label: u.name })),
                  ]}
                />
                <Select
                  label="Ambassador"
                  value={newT.amb_id}
                  onChange={(v) => setNewT((p) => ({ ...p, amb_id: v }))}
                  options={[
                    { value: "", label: "Unassigned" },
                    ...users
                      .filter((u) => u.role === "ambassador")
                      .map((u) => ({ value: u.id, label: u.name })),
                  ]}
                />
              </div>
              <div style={{ display: "flex", gap: 10 }}>
                <Btn onClick={addTerritory}>Assign</Btn>
                <Btn variant="ghost" onClick={() => setShowNewTerritory(false)}>
                  Cancel
                </Btn>
              </div>
            </Card>
          )}

          <Card>
            <Tbl
              headers={[
                "City",
                "State",
                "SDR",
                "Ambassador",
                "Clinics",
                "Live",
                "Est. Monthly Rev",
                "Status",
              ]}
              rows={territories.map((t) => {
                const tClinics = clinics.filter((c) => c.territory_id === t.id);
                const tLive = tClinics.filter((c) => c.status === "Live");
                const tRev = tLive.reduce(
                  (s, c) => s + c.monthly_orders * paySettings.avg_order_value,
                  0,
                );
                const statusColor =
                  t.status === "Active"
                    ? C.green
                    : t.status === "Pending"
                      ? C.yellow
                      : C.muted;
                const statusBg =
                  t.status === "Active"
                    ? C.greenBg
                    : t.status === "Pending"
                      ? C.yellowBg
                      : "#F1F5F9";
                return [
                  <strong>{t.city}</strong>,
                  <span style={{ color: C.muted }}>{t.state}</span>,
                  t.sdr_id ? (
                    userName(users, t.sdr_id)
                  ) : (
                    <span style={{ color: C.muted, fontStyle: "italic" }}>
                      Unassigned
                    </span>
                  ),
                  t.amb_id ? (
                    userName(users, t.amb_id)
                  ) : (
                    <span style={{ color: C.muted, fontStyle: "italic" }}>
                      Unassigned
                    </span>
                  ),
                  tClinics.length,
                  <span style={{ color: C.green, fontWeight: 700 }}>
                    {tLive.length}
                  </span>,
                  tRev > 0 ? (
                    <span style={{ color: C.blue, fontWeight: 700 }}>
                      ${tRev.toLocaleString()}/mo
                    </span>
                  ) : (
                    <span style={{ color: C.muted }}>—</span>
                  ),
                  <span
                    style={{
                      background: statusBg,
                      color: statusColor,
                      padding: "3px 10px",
                      borderRadius: 20,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    {t.status}
                  </span>,
                ];
              })}
            />
          </Card>
        </div>
      )}

      {/* CLINICS TAB */}
      {tab === "clinics" && (
        <Card>
          <Sec>All Clinic Activity</Sec>
          <Tbl
            headers={[
              "Clinic",
              "City",
              "SDR",
              "Ambassador",
              "Status",
              "Orders/mo",
              "Est. Rev",
              "Enterprise ID",
            ]}
            rows={clinics.map((c) => {
              const t = territories.find((t) => t.id === c.territory_id);
              return [
                <strong>{c.name}</strong>,
                <span style={{ color: C.muted }}>
                  {c.city}, {c.state}
                </span>,
                t?.sdr_id ? userName(users, t.sdr_id) : "—",
                t?.amb_id ? (
                  userName(users, t.amb_id)
                ) : (
                  <span style={{ color: C.muted, fontStyle: "italic" }}>—</span>
                ),
                <Badge status={c.status} />,
                c.status === "Live" ? (
                  <span style={{ fontWeight: 700 }}>{c.monthly_orders}</span>
                ) : (
                  <span style={{ color: C.muted }}>—</span>
                ),
                c.status === "Live" ? (
                  <span style={{ color: C.green, fontWeight: 700 }}>
                    $
                    {(
                      c.monthly_orders * paySettings.avg_order_value
                    ).toLocaleString()}
                    /mo
                  </span>
                ) : (
                  "—"
                ),
                c.enterprise_id ? (
                  <span
                    style={{
                      background: C.greenBg,
                      color: C.green,
                      padding: "2px 8px",
                      borderRadius: 6,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    ● {c.enterprise_id}
                  </span>
                ) : (
                  <span
                    style={{
                      background: C.yellowBg,
                      color: C.yellow,
                      padding: "2px 8px",
                      borderRadius: 6,
                      fontSize: 11,
                      fontWeight: 700,
                    }}
                  >
                    ⏳ Pending
                  </span>
                ),
              ];
            })}
          />
        </Card>
      )}

      {/* USERS TAB */}
      {tab === "users" && (
        <Card>
          <Sec>User Management</Sec>
          <Tbl
            headers={[
              "Name",
              "Role",
              "Pay Structure",
              "Territories",
              "Est. Monthly Earnings",
            ]}
            rows={users.map((u) => {
              const userTerritories = territories.filter(
                (t) => t.sdr_id === u.id || t.amb_id === u.id,
              );
              const liveClinicsForUser = clinics.filter((c) => {
                const t = territories.find((t) => t.id === c.territory_id);
                return (
                  c.status === "Live" &&
                  (t?.sdr_id === u.id || t?.amb_id === u.id)
                );
              });
              const rev = liveClinicsForUser.reduce(
                (s, c) => s + c.monthly_orders * paySettings.avg_order_value,
                0,
              );
              const pct =
                u.role === "sdr"
                  ? u.pay_structure === "A"
                    ? paySettings.optA_sdr_pct
                    : paySettings.optB_sdr_pct
                  : u.pay_structure === "A"
                    ? paySettings.optA_amb_pct
                    : paySettings.optB_amb_pct;
              const est = rev * (pct / 100);
              return [
                <strong>{u.name}</strong>,
                <span
                  style={{
                    background: u.role === "sdr" ? C.skyBg : C.purpleBg,
                    color: u.role === "sdr" ? C.sky : C.purple,
                    padding: "3px 10px",
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 700,
                    textTransform: "uppercase",
                  }}
                >
                  {u.role}
                </span>,
                <span
                  style={{
                    background: C.yellowBg,
                    color: C.yellow,
                    padding: "3px 10px",
                    borderRadius: 20,
                    fontSize: 11,
                    fontWeight: 700,
                  }}
                >
                  Option {u.pay_structure}
                </span>,
                userTerritories.map((t) => t.city).join(", ") || (
                  <span style={{ color: C.muted }}>None</span>
                ),
                <span style={{ color: C.green, fontWeight: 700 }}>
                  ${est.toFixed(0)}/mo
                </span>,
              ];
            })}
          />
        </Card>
      )}

      {/* PAY SETTINGS TAB */}
      {tab === "pay" && (
        <div>
          <div
            style={{
              display: "flex",
              justifyContent: "flex-end",
              marginBottom: 14,
            }}
          >
            {editPay ? (
              <div style={{ display: "flex", gap: 10 }}>
                <Btn onClick={savePay} variant="success">
                  Save Changes
                </Btn>
                <Btn
                  variant="ghost"
                  onClick={() => {
                    setEditPay(false);
                    setDraftPay(paySettings);
                  }}
                >
                  Cancel
                </Btn>
              </div>
            ) : (
              <Btn onClick={() => setEditPay(true)}>Edit Pay Rates</Btn>
            )}
          </div>

          <InfoBox color={C.accent} bg={C.accentGlow}>
            <strong>Shared-credit model:</strong> Both the SDR and Ambassador
            earn off every live clinic in their shared territory. These rates
            are not split — they stack. Adjust per the compensation agreement
            with each team member.
          </InfoBox>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr",
              gap: 20,
              marginTop: 20,
            }}
          >
            <Card>
              <Sec>Option A — Flat Sign-On + Revenue Share</Sec>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {[
                  ["SDR flat (per clinic signed)", "optA_sdr_flat", "$"],
                  [
                    "Ambassador flat (per clinic in territory)",
                    "optA_amb_flat",
                    "$",
                  ],
                  ["Dual-role flat (same person)", "optA_dual_flat", "$"],
                  ["SDR monthly rev share %", "optA_sdr_pct", "%"],
                  ["Ambassador monthly rev share %", "optA_amb_pct", "%"],
                  ["Dual-role monthly rev share %", "optA_dual_pct", "%"],
                ].map(([label, key, prefix]) => (
                  <div
                    key={key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 13, color: C.text }}>{label}</span>
                    {editPay ? (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <span style={{ fontSize: 13, color: C.muted }}>
                          {prefix}
                        </span>
                        <input
                          type="number"
                          value={draftPay[key]}
                          onChange={(e) =>
                            setDraftPay((p) => ({
                              ...p,
                              [key]: parseFloat(e.target.value) || 0,
                            }))
                          }
                          style={{
                            width: 70,
                            border: `1px solid ${C.border}`,
                            borderRadius: 7,
                            padding: "5px 8px",
                            fontSize: 13,
                            textAlign: "right",
                          }}
                        />
                      </div>
                    ) : (
                      <strong style={{ color: C.blue }}>
                        {prefix}
                        {paySettings[key]}
                        {prefix === "%" ? "" : ""}
                      </strong>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card>
              <Sec>Option B — Revenue Share Only</Sec>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 14 }}
              >
                {[
                  ["SDR monthly rev share %", "optB_sdr_pct", "%"],
                  ["Ambassador monthly rev share %", "optB_amb_pct", "%"],
                  ["Dual-role monthly rev share %", "optB_dual_pct", "%"],
                ].map(([label, key, prefix]) => (
                  <div
                    key={key}
                    style={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <span style={{ fontSize: 13, color: C.text }}>{label}</span>
                    {editPay ? (
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        <span style={{ fontSize: 13, color: C.muted }}>
                          {prefix}
                        </span>
                        <input
                          type="number"
                          value={draftPay[key]}
                          onChange={(e) =>
                            setDraftPay((p) => ({
                              ...p,
                              [key]: parseFloat(e.target.value) || 0,
                            }))
                          }
                          style={{
                            width: 70,
                            border: `1px solid ${C.border}`,
                            borderRadius: 7,
                            padding: "5px 8px",
                            fontSize: 13,
                            textAlign: "right",
                          }}
                        />
                      </div>
                    ) : (
                      <strong style={{ color: C.blue }}>
                        {prefix}
                        {paySettings[key]}
                      </strong>
                    )}
                  </div>
                ))}
                <div
                  style={{
                    borderTop: `1px solid ${C.border}`,
                    paddingTop: 14,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <span style={{ fontSize: 13, color: C.text }}>
                    Avg order value (global default)
                  </span>
                  {editPay ? (
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 6 }}
                    >
                      <span style={{ fontSize: 13, color: C.muted }}>$</span>
                      <input
                        type="number"
                        value={draftPay.avg_order_value}
                        onChange={(e) =>
                          setDraftPay((p) => ({
                            ...p,
                            avg_order_value: parseInt(e.target.value) || 200,
                          }))
                        }
                        style={{
                          width: 70,
                          border: `1px solid ${C.border}`,
                          borderRadius: 7,
                          padding: "5px 8px",
                          fontSize: 13,
                          textAlign: "right",
                        }}
                      />
                    </div>
                  ) : (
                    <strong style={{ color: C.blue }}>
                      ${paySettings.avg_order_value}
                    </strong>
                  )}
                </div>
              </div>
            </Card>
          </div>

          <Card style={{ marginTop: 20 }}>
            <Sec>Live Pay Estimate Preview (based on current rates)</Sec>
            <Tbl
              headers={[
                "User",
                "Role",
                "Plan",
                "Live Clinics in Territory",
                "Territory Monthly Rev",
                "Est. Earnings",
              ]}
              rows={users.map((u) => {
                const liveClinicsForUser = clinics.filter((c) => {
                  const t = territories.find((t) => t.id === c.territory_id);
                  return (
                    c.status === "Live" &&
                    (t?.sdr_id === u.id || t?.amb_id === u.id)
                  );
                });
                const rev = liveClinicsForUser.reduce(
                  (s, c) => s + c.monthly_orders * paySettings.avg_order_value,
                  0,
                );
                const pct =
                  u.role === "sdr"
                    ? u.pay_structure === "A"
                      ? paySettings.optA_sdr_pct
                      : paySettings.optB_sdr_pct
                    : u.pay_structure === "A"
                      ? paySettings.optA_amb_pct
                      : paySettings.optB_amb_pct;
                const est = rev * (pct / 100);
                return [
                  <strong>{u.name}</strong>,
                  u.role,
                  `Option ${u.pay_structure}`,
                  liveClinicsForUser.length,
                  `$${rev.toLocaleString()}/mo`,
                  <span style={{ color: C.green, fontWeight: 800 }}>
                    ${est.toFixed(0)}/mo
                  </span>,
                ];
              })}
            />
          </Card>
        </div>
      )}
    </div>
  );
}

// ─── SDR VIEW ────────────────────────────────────────────────
function SDRView({ clinics, setClinics, territories, users, paySettings }) {
  const ME = {
    id: "u1",
    name: "Maureen Mutio",
    role: "sdr",
    pay_structure: "B",
  };
  const myTerritories = territories.filter((t) => t.sdr_id === ME.id);
  const myClinics = clinics.filter((c) =>
    myTerritories.some((t) => t.id === c.territory_id),
  );
  const liveClinics = myClinics.filter((c) => c.status === "Live");
  const totalRev = liveClinics.reduce(
    (s, c) => s + c.monthly_orders * paySettings.avg_order_value,
    0,
  );
  const myPay = totalRev * (paySettings.optB_sdr_pct / 100);

  const [filterCity, setFilterCity] = useState("All");
  const [showAdd, setShowAdd] = useState(false);
  const [newC, setNewC] = useState({
    name: "",
    territory_id: myTerritories[0]?.id || "",
    contact: "",
    phone: "",
    hasMD: false,
    hasNurses: false,
    sdr_notes: "",
  });
  const [editNotes, setEditNotes] = useState(null);

  const cities = ["All", ...myTerritories.map((t) => t.city)];
  const displayed =
    filterCity === "All"
      ? myClinics
      : myClinics.filter((c) => c.city === filterCity);

  function addClinic() {
    if (!newC.name || !newC.territory_id) return;
    const t = territories.find((t) => t.id === newC.territory_id);
    setClinics((p) => [
      ...p,
      {
        id: "c" + Date.now(),
        ...newC,
        city: t?.city || "",
        state: t?.state || "",
        status: "Not Contacted",
        added_by: ME.id,
        monthly_orders: 0,
        enterprise_id: "",
        amb_notes: "",
      },
    ]);
    setNewC({
      name: "",
      territory_id: myTerritories[0]?.id || "",
      contact: "",
      phone: "",
      hasMD: false,
      hasNurses: false,
      sdr_notes: "",
    });
    setShowAdd(false);
  }

  function updateStatus(id, status) {
    setClinics((p) => p.map((c) => (c.id === id ? { ...c, status } : c)));
  }

  function saveNotes(id, notes) {
    setClinics((p) =>
      p.map((c) => (c.id === id ? { ...c, sdr_notes: notes } : c)),
    );
    setEditNotes(null);
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          marginBottom: 24,
        }}
      >
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>
            SDR Dashboard
          </div>
          <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>
            Maureen Mutio ·{" "}
            {myTerritories.map((t) => `${t.city} ${t.state}`).join(" · ")}
          </div>
        </div>
        <Btn onClick={() => setShowAdd(true)}>+ Add Clinic</Btn>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <StatCard
          icon="📍"
          label="My Territories"
          value={myTerritories.length}
          sub="active cities"
        />
        <StatCard
          icon="🏥"
          label="Clinics in Pipeline"
          value={myClinics.length}
        />
        <StatCard
          icon="✅"
          label="Live Clinics"
          value={liveClinics.length}
          sub="on Enterprise"
          accent={C.green}
        />
        <StatCard
          icon="💰"
          label="Est. Monthly Pay"
          value={`$${myPay.toFixed(0)}`}
          sub={`${paySettings.optB_sdr_pct}% rev share`}
          accent={C.blue}
        />
      </div>

      {showAdd && (
        <Card
          style={{
            marginBottom: 18,
            borderColor: C.accent,
            boxShadow: `0 0 0 3px ${C.accentGlow}`,
          }}
        >
          <Sec>Add Clinic to Pipeline</Sec>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "1fr 1fr 1fr 1fr",
              gap: 12,
              marginBottom: 12,
            }}
          >
            <Input
              label="Clinic Name"
              value={newC.name}
              onChange={(v) => setNewC((p) => ({ ...p, name: v }))}
            />
            <Input
              label="Contact Person"
              value={newC.contact}
              onChange={(v) => setNewC((p) => ({ ...p, contact: v }))}
            />
            <Input
              label="Phone"
              value={newC.phone}
              onChange={(v) => setNewC((p) => ({ ...p, phone: v }))}
            />
            <Select
              label="Territory"
              value={newC.territory_id}
              onChange={(v) => setNewC((p) => ({ ...p, territory_id: v }))}
              options={myTerritories.map((t) => ({
                value: t.id,
                label: `${t.city}, ${t.state}`,
              }))}
            />
          </div>
          <div style={{ marginBottom: 12 }}>
            <Input
              label="Notes"
              value={newC.sdr_notes}
              onChange={(v) => setNewC((p) => ({ ...p, sdr_notes: v }))}
              placeholder="Initial notes..."
            />
          </div>
          <div style={{ display: "flex", gap: 20, marginBottom: 14 }}>
            {[
              ["Has Own MD?", "hasMD"],
              ["Has Own Nurses?", "hasNurses"],
            ].map(([label, key]) => (
              <label
                key={key}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                  fontSize: 13,
                  cursor: "pointer",
                  fontWeight: 600,
                }}
              >
                <input
                  type="checkbox"
                  checked={newC[key]}
                  onChange={(e) =>
                    setNewC((p) => ({ ...p, [key]: e.target.checked }))
                  }
                  style={{ width: 15, height: 15 }}
                />
                {label}
              </label>
            ))}
          </div>
          <div style={{ display: "flex", gap: 10 }}>
            <Btn onClick={addClinic}>Add to Pipeline</Btn>
            <Btn variant="ghost" onClick={() => setShowAdd(false)}>
              Cancel
            </Btn>
          </div>
        </Card>
      )}

      <Card>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginBottom: 16,
          }}
        >
          <Sec>Clinic Pipeline</Sec>
          <div style={{ display: "flex", gap: 6 }}>
            {cities.map((city) => (
              <button
                key={city}
                onClick={() => setFilterCity(city)}
                style={{
                  background: filterCity === city ? C.navy : C.surface,
                  color: filterCity === city ? "#fff" : C.muted,
                  border: `1px solid ${filterCity === city ? C.navy : C.border}`,
                  borderRadius: 20,
                  padding: "4px 13px",
                  fontSize: 12,
                  fontWeight: 600,
                  cursor: "pointer",
                }}
              >
                {city}
              </button>
            ))}
          </div>
        </div>

        <div style={{ overflowX: "auto" }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
          >
            <thead>
              <tr style={{ background: C.navy }}>
                {[
                  "Clinic",
                  "City",
                  "Contact",
                  "MD",
                  "Nurses",
                  "Status",
                  "Ambassador",
                  "SDR Notes",
                  "Update Status",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 12px",
                      textAlign: "left",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 11,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.map((c, i) => {
                const t = territories.find((t) => t.id === c.territory_id);
                const ambName = t?.amb_id ? userName(users, t.amb_id) : null;
                return (
                  <tr
                    key={c.id}
                    style={{
                      background: i % 2 === 0 ? C.card : C.surface,
                      borderBottom: `1px solid ${C.border}`,
                    }}
                  >
                    <td style={{ padding: "10px 12px", fontWeight: 700 }}>
                      {c.name}
                    </td>
                    <td
                      style={{
                        padding: "10px 12px",
                        color: C.muted,
                        whiteSpace: "nowrap",
                      }}
                    >
                      {c.city}, {c.state}
                    </td>
                    <td style={{ padding: "10px 12px", color: C.muted }}>
                      {c.contact}
                    </td>
                    <td style={{ padding: "10px 12px", textAlign: "center" }}>
                      {c.hasMD ? (
                        <span style={{ color: C.green, fontWeight: 700 }}>
                          ✓
                        </span>
                      ) : (
                        <span style={{ color: C.muted }}>—</span>
                      )}
                    </td>
                    <td style={{ padding: "10px 12px", textAlign: "center" }}>
                      {c.hasNurses ? (
                        <span style={{ color: C.green, fontWeight: 700 }}>
                          ✓
                        </span>
                      ) : (
                        <span style={{ color: C.muted }}>—</span>
                      )}
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <Badge status={c.status} />
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      {ambName ? (
                        <span
                          style={{
                            color: C.blue,
                            fontWeight: 600,
                            fontSize: 12,
                          }}
                        >
                          {ambName}
                        </span>
                      ) : (
                        <span
                          style={{
                            color: C.muted,
                            fontStyle: "italic",
                            fontSize: 12,
                          }}
                        >
                          —
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "10px 12px", maxWidth: 160 }}>
                      {editNotes === c.id ? (
                        <div style={{ display: "flex", gap: 6 }}>
                          <input
                            defaultValue={c.sdr_notes}
                            id={`note-${c.id}`}
                            style={{
                              border: `1px solid ${C.border}`,
                              borderRadius: 6,
                              padding: "4px 8px",
                              fontSize: 12,
                              width: 120,
                            }}
                          />
                          <Btn
                            small
                            onClick={() =>
                              saveNotes(
                                c.id,
                                document.getElementById(`note-${c.id}`).value,
                              )
                            }
                            variant="success"
                          >
                            ✓
                          </Btn>
                        </div>
                      ) : (
                        <span
                          style={{
                            color: C.muted,
                            fontSize: 12,
                            cursor: "pointer",
                          }}
                          onClick={() => setEditNotes(c.id)}
                          title="Click to edit"
                        >
                          {c.sdr_notes || <em>Add note...</em>}
                        </span>
                      )}
                    </td>
                    <td style={{ padding: "10px 12px" }}>
                      <select
                        value={c.status}
                        onChange={(e) => updateStatus(c.id, e.target.value)}
                        style={{
                          border: `1px solid ${C.border}`,
                          borderRadius: 7,
                          padding: "5px 8px",
                          fontSize: 12,
                          background: "#fff",
                        }}
                      >
                        {Object.keys(STATUS).map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </Card>

      <Card style={{ marginTop: 20 }}>
        <Sec>My Live Clinics — Pay Breakdown (Option B)</Sec>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 14,
          }}
        >
          {liveClinics.map((c) => {
            const clinicRev = c.monthly_orders * paySettings.avg_order_value;
            const clinicPay = clinicRev * (paySettings.optB_sdr_pct / 100);
            return (
              <div
                key={c.id}
                style={{
                  background: C.surface,
                  borderRadius: 10,
                  padding: "14px 16px",
                  border: `1px solid ${C.border}`,
                }}
              >
                <div style={{ fontWeight: 700, marginBottom: 4 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 2 }}>
                  {c.city} · {c.monthly_orders} orders/mo
                </div>
                <div style={{ fontSize: 12, color: C.muted, marginBottom: 8 }}>
                  Clinic rev: ${clinicRev.toLocaleString()}/mo
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                  <span
                    style={{
                      fontSize: 11,
                      background: C.greenBg,
                      color: C.green,
                      padding: "2px 8px",
                      borderRadius: 20,
                      fontWeight: 700,
                    }}
                  >
                    📡 Enterprise
                  </span>
                  <span
                    style={{ fontSize: 13, color: C.green, fontWeight: 800 }}
                  >
                    +${clinicPay.toFixed(0)}/mo
                  </span>
                </div>
              </div>
            );
          })}
        </div>
        <div
          style={{
            marginTop: 14,
            padding: "12px 16px",
            background: C.accentGlow,
            borderRadius: 10,
            border: `1px solid ${C.accent}`,
            fontSize: 14,
            fontWeight: 800,
            color: C.blue,
          }}
        >
          Total estimated monthly earnings: ${myPay.toFixed(0)} (
          {paySettings.optB_sdr_pct}% of ${totalRev.toLocaleString()}/mo
          territory rev)
        </div>
      </Card>
    </div>
  );
}

// ─── AMBASSADOR VIEW ─────────────────────────────────────────
function AmbassadorView({
  clinics,
  setClinics,
  territories,
  users,
  paySettings,
}) {
  const ME = {
    id: "u2",
    name: "Carlos Rivera",
    role: "ambassador",
    pay_structure: "B",
  };
  const myTerritories = territories.filter((t) => t.amb_id === ME.id);
  const myClinics = clinics.filter((c) =>
    myTerritories.some((t) => t.id === c.territory_id),
  );
  const liveClinics = myClinics.filter((c) => c.status === "Live");
  const totalRev = liveClinics.reduce(
    (s, c) => s + c.monthly_orders * paySettings.avg_order_value,
    0,
  );
  const myPay = totalRev * (paySettings.optB_amb_pct / 100);
  const [editNotes, setEditNotes] = useState(null);

  function updateStatus(id, status) {
    setClinics((p) => p.map((c) => (c.id === id ? { ...c, status } : c)));
  }
  function saveAmbNotes(id, notes) {
    setClinics((p) =>
      p.map((c) => (c.id === id ? { ...c, amb_notes: notes } : c)),
    );
    setEditNotes(null);
  }

  const canEditStatus = ["Contacted", "Meeting Set", "Onboarding"];

  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <div style={{ fontSize: 22, fontWeight: 800, color: C.text }}>
          Ambassador Dashboard
        </div>
        <div style={{ fontSize: 13, color: C.muted, marginTop: 3 }}>
          Carlos Rivera ·{" "}
          {myTerritories.map((t) => `${t.city} ${t.state}`).join(" · ")}
        </div>
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4,1fr)",
          gap: 14,
          marginBottom: 28,
        }}
      >
        <StatCard
          icon="📍"
          label="My Territory"
          value={myTerritories.map((t) => t.city).join(", ")}
          sub="assigned by Admin"
        />
        <StatCard
          icon="🏥"
          label="Clinics in Territory"
          value={myClinics.length}
          sub="tracked by SDR"
        />
        <StatCard
          icon="✅"
          label="Live Clinics"
          value={liveClinics.length}
          sub="generating orders"
          accent={C.green}
        />
        <StatCard
          icon="💰"
          label="Est. Monthly Pay"
          value={`$${myPay.toFixed(0)}`}
          sub={`${paySettings.optB_amb_pct}% of territory rev`}
          accent={C.blue}
        />
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: 20,
          marginBottom: 20,
        }}
      >
        <Card>
          <Sec>Your Role</Sec>
          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {[
              [
                "🤝",
                "Outreach Support",
                "Work alongside the SDR. You can make introductions, walk into clinics, attend meetings, and assist with initial conversations. Log your activity in ambassador notes.",
              ],
              [
                "📋",
                "Onboarding Assist",
                "Be present during onboarding calls or in-person setup if needed. Your local presence builds trust and gets clinics live faster.",
              ],
              [
                "📣",
                "Community Building",
                "Represent NudgeWorld in your territory. Events, referrals, warm intros. Any clinic you connect with goes into the shared pipeline.",
              ],
              [
                "💰",
                "Shared Credit",
                "You earn on every live clinic in your territory — not just the ones you personally touched. This is a team model. The more the territory produces, the more you earn.",
              ],
            ].map(([icon, title, desc]) => (
              <div key={title} style={{ display: "flex", gap: 12 }}>
                <span style={{ fontSize: 18, flexShrink: 0, marginTop: 1 }}>
                  {icon}
                </span>
                <div>
                  <div
                    style={{ fontWeight: 700, fontSize: 13, marginBottom: 3 }}
                  >
                    {title}
                  </div>
                  <div
                    style={{ fontSize: 12, color: C.muted, lineHeight: 1.6 }}
                  >
                    {desc}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        <Card>
          <Sec>Live Clinics — Pay Breakdown</Sec>
          {liveClinics.length === 0 && (
            <div style={{ color: C.muted, fontSize: 13 }}>
              No live clinics yet in your territory.
            </div>
          )}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {liveClinics.map((c) => {
              const clinicRev = c.monthly_orders * paySettings.avg_order_value;
              const clinicPay = clinicRev * (paySettings.optB_amb_pct / 100);
              return (
                <div
                  key={c.id}
                  style={{
                    background: C.surface,
                    borderRadius: 10,
                    padding: "12px 14px",
                    border: `1px solid ${C.border}`,
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "flex-start",
                    }}
                  >
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>
                        {c.name}
                      </div>
                      <div
                        style={{ fontSize: 11, color: C.muted, marginTop: 2 }}
                      >
                        {c.monthly_orders} orders/mo · $
                        {clinicRev.toLocaleString()}/mo clinic rev
                      </div>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div
                        style={{
                          fontSize: 13,
                          color: C.green,
                          fontWeight: 800,
                        }}
                      >
                        +${clinicPay.toFixed(0)}/mo
                      </div>
                      <div style={{ fontSize: 10, color: C.muted }}>
                        📡 Enterprise
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          {liveClinics.length > 0 && (
            <div
              style={{
                marginTop: 12,
                padding: "10px 14px",
                background: C.accentGlow,
                borderRadius: 8,
                border: `1px solid ${C.accent}`,
                fontWeight: 800,
                color: C.blue,
                fontSize: 14,
              }}
            >
              Total: ${myPay.toFixed(0)}/mo
            </div>
          )}
        </Card>
      </div>

      <Card>
        <Sec>Territory Pipeline — Your View</Sec>
        <InfoBox color={C.blue} bg="#EFF6FF">
          You can update clinic status to <strong>Contacted</strong>,{" "}
          <strong>Meeting Set</strong>, or <strong>Onboarding</strong>, and add
          your own ambassador notes. The SDR handles creation and final status.
        </InfoBox>
        <div style={{ marginTop: 16, overflowX: "auto" }}>
          <table
            style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}
          >
            <thead>
              <tr style={{ background: C.navy }}>
                {[
                  "Clinic",
                  "Contact",
                  "Status",
                  "SDR Notes",
                  "Your Notes",
                  "Update Status",
                ].map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: "10px 12px",
                      textAlign: "left",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 11,
                      textTransform: "uppercase",
                      letterSpacing: "0.04em",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {myClinics.map((c, i) => (
                <tr
                  key={c.id}
                  style={{
                    background: i % 2 === 0 ? C.card : C.surface,
                    borderBottom: `1px solid ${C.border}`,
                  }}
                >
                  <td style={{ padding: "10px 12px", fontWeight: 700 }}>
                    {c.name}
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      color: C.muted,
                      fontSize: 12,
                    }}
                  >
                    {c.contact}
                    <br />
                    <span style={{ fontSize: 11 }}>{c.phone}</span>
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    <Badge status={c.status} />
                  </td>
                  <td
                    style={{
                      padding: "10px 12px",
                      color: C.muted,
                      fontSize: 12,
                      maxWidth: 140,
                    }}
                  >
                    {c.sdr_notes || <em>—</em>}
                  </td>
                  <td style={{ padding: "10px 12px", maxWidth: 150 }}>
                    {editNotes === c.id ? (
                      <div style={{ display: "flex", gap: 6 }}>
                        <input
                          defaultValue={c.amb_notes}
                          id={`ambnote-${c.id}`}
                          style={{
                            border: `1px solid ${C.border}`,
                            borderRadius: 6,
                            padding: "4px 8px",
                            fontSize: 12,
                            width: 110,
                          }}
                        />
                        <Btn
                          small
                          variant="success"
                          onClick={() =>
                            saveAmbNotes(
                              c.id,
                              document.getElementById(`ambnote-${c.id}`).value,
                            )
                          }
                        >
                          ✓
                        </Btn>
                      </div>
                    ) : (
                      <span
                        style={{
                          color: c.amb_notes ? C.blue : C.muted,
                          fontSize: 12,
                          cursor: "pointer",
                          fontStyle: c.amb_notes ? "normal" : "italic",
                        }}
                        onClick={() => setEditNotes(c.id)}
                      >
                        {c.amb_notes || "Add note..."}
                      </span>
                    )}
                  </td>
                  <td style={{ padding: "10px 12px" }}>
                    {canEditStatus.includes(c.status) ||
                    c.status === "Not Contacted" ? (
                      <select
                        value={c.status}
                        onChange={(e) => updateStatus(c.id, e.target.value)}
                        style={{
                          border: `1px solid ${C.border}`,
                          borderRadius: 7,
                          padding: "5px 8px",
                          fontSize: 12,
                          background: "#fff",
                        }}
                      >
                        {[
                          "Not Contacted",
                          "Contacted",
                          "Meeting Set",
                          "Onboarding",
                        ].map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    ) : (
                      <span
                        style={{
                          fontSize: 12,
                          color: C.muted,
                          fontStyle: "italic",
                        }}
                      >
                        Locked
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

// ─── APP SHELL ────────────────────────────────────────────────
const TABS = [
  { id: "admin", label: "Admin", icon: "⚙️" },
  { id: "sdr", label: "SDR — Maureen", icon: "📋" },
  { id: "ambassador", label: "Ambassador — Carlos", icon: "🤝" },
];

export default function App() {
  const [activeTab, setActiveTab] = useState("admin");
  const [territories, setTerritories] = useState(INIT_TERRITORIES);
  const [clinics, setClinics] = useState(INIT_CLINICS);
  const [users, setUsers] = useState(INIT_USERS);
  const [paySettings, setPaySettings] = useState(INIT_PAY);

  return (
    <div
      style={{
        fontFamily: "'DM Sans', 'Segoe UI', sans-serif",
        background: C.surface,
        minHeight: "100vh",
      }}
    >
      {/* Header */}
      <div
        style={{
          background: C.navy,
          padding: "0 32px",
          display: "flex",
          alignItems: "center",
          gap: 36,
          position: "sticky",
          top: 0,
          zIndex: 100,
          boxShadow: "0 2px 20px rgba(15,31,61,0.35)",
        }}
      >
        <div
          style={{
            padding: "15px 0",
            display: "flex",
            alignItems: "center",
            gap: 10,
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 34,
              height: 34,
              background: C.accent,
              borderRadius: 9,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 900,
              fontSize: 13,
              color: C.navy,
              letterSpacing: "-0.02em",
            }}
          >
            HT
          </div>
          <div>
            <div
              style={{
                color: "#fff",
                fontWeight: 800,
                fontSize: 15,
                letterSpacing: "-0.02em",
              }}
            >
              HubTrack
            </div>
            <div style={{ color: "rgba(255,255,255,0.35)", fontSize: 10 }}>
              Field Operations Platform
            </div>
          </div>
        </div>

        <div style={{ display: "flex", gap: 2 }}>
          {TABS.map((t) => (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id)}
              style={{
                background:
                  activeTab === t.id ? "rgba(0,168,214,0.18)" : "transparent",
                color: activeTab === t.id ? C.accent : "rgba(255,255,255,0.5)",
                border:
                  activeTab === t.id
                    ? `1px solid rgba(0,168,214,0.35)`
                    : "1px solid transparent",
                borderRadius: 8,
                padding: "8px 16px",
                fontWeight: 600,
                fontSize: 13,
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 7,
                transition: "all 0.15s",
              }}
            >
              <span style={{ fontSize: 15 }}>{t.icon}</span> {t.label}
            </button>
          ))}
        </div>

        <div
          style={{
            marginLeft: "auto",
            display: "flex",
            alignItems: "center",
            gap: 8,
          }}
        >
          <span
            style={{
              fontSize: 11,
              background: "rgba(13,158,107,0.2)",
              color: "#34D399",
              padding: "3px 10px",
              borderRadius: 20,
              fontWeight: 700,
            }}
          >
            ● Enterprise Connected
          </span>
          <span
            style={{
              fontSize: 11,
              color: "rgba(255,255,255,0.25)",
              fontStyle: "italic",
            }}
          >
            Mock · Dev handoff v2
          </span>
        </div>
      </div>

      {/* Body */}
      <div style={{ maxWidth: 1260, margin: "0 auto", padding: "30px 28px" }}>
        {activeTab === "admin" && (
          <AdminView
            territories={territories}
            setTerritories={setTerritories}
            clinics={clinics}
            setClinics={setClinics}
            users={users}
            setUsers={setUsers}
            paySettings={paySettings}
            setPaySettings={setPaySettings}
          />
        )}
        {activeTab === "sdr" && (
          <SDRView
            clinics={clinics}
            setClinics={setClinics}
            territories={territories}
            users={users}
            paySettings={paySettings}
          />
        )}
        {activeTab === "ambassador" && (
          <AmbassadorView
            clinics={clinics}
            setClinics={setClinics}
            territories={territories}
            users={users}
            paySettings={paySettings}
          />
        )}
      </div>
    </div>
  );
}
