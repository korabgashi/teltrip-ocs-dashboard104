"use client";
import { useState } from "react";

export default function DashboardPage() {
  const [subs, setSubs] = useState([]);
  const [raw, setRaw] = useState(null);
  const [loading, setLoading] = useState(false);

  async function fetchSubs() {
    setLoading(true);
    try {
      const res = await fetch("/api/ocs/list-subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ accountId: 3771 })
      });
      const json = await res.json();
      setRaw(json);
      setSubs(json?.listSubscriber?.subscriberList || []);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div style={{ padding: 20 }}>
      <h1>OCS Dashboard</h1>
      <button onClick={fetchSubs} disabled={loading}>
        {loading ? "Loading..." : "Refresh"}
      </button>
      <pre style={{ background: "#eee", padding: 10, marginTop: 20 }}>
        Raw: {JSON.stringify(raw, null, 2)}
      </pre>
      <table border="1" cellPadding="5" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Subscriber ID</th>
            <th>ICCID</th>
          </tr>
        </thead>
        <tbody>
          {subs.map((s, i) => (
            <tr key={i}>
              <td>{s.subscriberId}</td>
              <td>{(s.imsiList && s.imsiList[0]?.iccid) || ""}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
