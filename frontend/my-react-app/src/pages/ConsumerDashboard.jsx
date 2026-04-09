import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

// All meters linked to consumers (matches your DB)
const ALL_METERS = [
  { id: 1, meter_number: "MTR001", user_email: "user1@test.com", ip: "192.168.1.10", consumption: 150.5, last_comm: "2026-04-09T13:51:14Z" },
  { id: 2, meter_number: "MTR002", user_email: "user2@test.com", ip: "192.168.1.11", consumption: 200,   last_comm: "2026-04-09T13:51:14Z" },
  { id: 3, meter_number: "MTR003", user_email: "user3@test.com", ip: "192.168.1.12", consumption: 175.2, last_comm: "2026-04-09T13:51:14Z" },
  { id: 4, meter_number: "MTR004", user_email: "user4@test.com", ip: "192.168.1.13", consumption: 300.8, last_comm: "2026-04-09T13:51:14Z" },
];

const card = { border: "1px solid #ddd", borderRadius: 8, padding: 16, background: "#fff" };
const btn = (bg) => ({ padding: "9px 16px", background: bg, color: "white", border: "none", borderRadius: 4, cursor: "pointer", fontSize: 13 });

export default function ConsumerDashboard() {
  const [user, setUser] = useState(null);
  const [meters, setMeters] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) return navigate("/");
    const u = JSON.parse(stored);
    if (u.role !== "consumer") return navigate("/");
    setUser(u);
    // ✅ Filter only THIS consumer's meters by their email
    setMeters(ALL_METERS.filter(m => m.user_email === u.email));
  }, [navigate]);

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", background: "#f5f5f5" }}>

      {/* Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", background: "#fff", borderBottom: "1px solid #ddd" }}>
        <h1 style={{ margin: 0 }}>Consumer Dashboard</h1>
        <div>
          <span style={{ fontSize: 14, color: "#555" }}>Welcome, {user.email} (Consumer)</span>
          <button onClick={() => { localStorage.removeItem("user"); navigate("/"); }}
            style={{ marginLeft: 16, ...btn("#dc3545") }}>
            Logout
          </button>
        </div>
      </header>

      {/* Content */}
      <div style={{ padding: 24 }}>
        <h2 style={{ marginBottom: 20 }}>Your Meter Usage</h2>

        {meters.length === 0 ? (
          <p style={{ color: "#888" }}>No meters assigned to your account yet.</p>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
            {meters.map(m => (
              <div key={m.id} style={card}>
                <h3 style={{ marginBottom: 12 }}>⚡ {m.meter_number}</h3>
                <p><strong>IP Address:</strong> {m.ip}</p>
                <p><strong>Last Communication:</strong> {new Date(m.last_comm).toLocaleString()}</p>
                <p><strong>Consumption:</strong> {m.consumption} kWh</p>
                <div style={{ marginTop: 12, padding: 10, background: "#f0f8f0", borderRadius: 6 }}>
                  <strong>Status:</strong>{" "}
                  <span style={{ color: "#28a745" }}>● Active</span>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Quick Actions */}
        <div style={{ marginTop: 32, padding: 20, background: "#fff", borderRadius: 8, border: "1px solid #ddd" }}>
          <h3 style={{ marginBottom: 12 }}>Quick Actions</h3>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button style={btn("#007bff")}>Report Issue</button>
            <button style={btn("#6c757d")}>View History</button>
            <button style={btn("#17a2b8")}>Contact Support</button>
          </div>
        </div>
      </div>
    </div>
  );
}