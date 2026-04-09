import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const METERS = [
  { id: 1, meter_number: "MTR001", consumer: "User1", email: "user1@test.com", ip: "192.168.1.10", consumption: 150.5, last_comm: "2026-04-09T13:51:14Z" },
  { id: 2, meter_number: "MTR002", consumer: "User2", email: "user2@test.com", ip: "192.168.1.11", consumption: 200,   last_comm: "2026-04-09T13:51:14Z" },
  { id: 3, meter_number: "MTR003", consumer: "User3", email: "user3@test.com", ip: "192.168.1.12", consumption: 175.2, last_comm: "2026-04-09T13:51:14Z" },
  { id: 4, meter_number: "MTR004", consumer: "User4", email: "user4@test.com", ip: "192.168.1.13", consumption: 300.8, last_comm: "2026-04-09T13:51:14Z" },
];

const th = { padding: "10px 14px", textAlign: "left", borderBottom: "1px solid #ddd", background: "#f0f0f0", whiteSpace: "nowrap" };
const td = { padding: "10px 14px", borderBottom: "1px solid #f0f0f0", whiteSpace: "nowrap" };
const btn = (bg, color = "white") => ({ padding: "4px 10px", background: bg, color, border: "none", borderRadius: 4, cursor: "pointer", fontSize: 12 });

export default function AdminDashboard() {
  const [user, setUser] = useState(null);
  const [meters, setMeters] = useState(METERS);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (!stored) return navigate("/");
    const u = JSON.parse(stored);
    if (u.role !== "admin") return navigate("/");
    setUser(u);
  }, [navigate]);

  if (!user) return <div>Loading...</div>;

  return (
    <div style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", background: "#f5f5f5" }}>

      {/* Header */}
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "16px 24px", background: "#fff", borderBottom: "1px solid #ddd" }}>
        <h1 style={{ margin: 0 }}>Admin Dashboard</h1>
        <div>
          <span style={{ fontSize: 14, color: "#555" }}>Welcome, {user.email} (Admin)</span>
          <button onClick={() => { localStorage.removeItem("user"); navigate("/"); }}
            style={{ marginLeft: 16, padding: "8px 16px", background: "#dc3545", color: "white", border: "none", borderRadius: 4, cursor: "pointer" }}>
            Logout
          </button>
        </div>
      </header>

      {/* Content */}
      <div style={{ padding: 24 }}>
        <h2 style={{ textAlign: "center", marginBottom: 20 }}>Meter Management</h2>

        <div style={{ display: "flex", gap: 10, marginBottom: 16 }}>
          <button style={{ ...btn("#007bff"), padding: "9px 18px", fontSize: 13 }}>+ Add New Meter</button>
          <button onClick={() => setMeters([...METERS])} style={{ ...btn("#28a745"), padding: "9px 18px", fontSize: 13 }}>⟳ Refresh</button>
        </div>

        <p style={{ marginBottom: 10, fontWeight: 500 }}>All Meters ({meters.length})</p>

        <div style={{ overflowX: "auto", borderRadius: 8, border: "1px solid #ddd" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", background: "#fff", fontSize: 13 }}>
            <thead>
              <tr>
                {["Meter No.", "Consumer", "Email", "IP Address", "Last Communication", "Consumption", "Actions"].map(h => (
                  <th key={h} style={th}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {meters.map((m, i) => (
                <tr key={m.id} style={{ background: i % 2 === 0 ? "#fff" : "#fafafa" }}>
                  <td style={td}><strong>{m.meter_number}</strong></td>
                  <td style={td}>{m.consumer}</td>
                  <td style={td}>{m.email}</td>
                  <td style={td}>{m.ip}</td>
                  <td style={td}>{new Date(m.last_comm).toLocaleString()}</td>
                  <td style={td}>{m.consumption} kWh</td>
                  <td style={td}>
                    <button style={btn("#ffc107", "#000")}>Edit</button>
                    <button onClick={() => setMeters(meters.filter(x => x.id !== m.id))}
                      style={{ ...btn("#dc3545"), marginLeft: 6 }}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}