import React, { useState, useEffect } from "react";
import Head from "next/head";

export default function VisualAIShop() {
  const [prompt, setPrompt] = useState("");
  const [designReady, setDesignReady] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(0);
  const [piUser, setPiUser] = useState(null);

  useEffect(() => {
    if (typeof window !== "undefined" && window.Pi) {
      window.Pi.init({ version: "2.0", sandbox: true });
    }
  }, []);

  const handlePiLogin = async () => {
    if (!window.Pi) return alert("Please open this app inside Pi Browser.");
    try {
      const auth = await window.Pi.authenticate(["username", "payments"], (p) => console.log(p));
      setPiUser(auth.user);
    } catch (err) {
      console.error(err);
    }
  };

  const demoCatalog = [
    {
      label: "Velvet Emerald Sofa",
      matches: [
        { id: "p1", title: "Modern Emerald 3-Seater Sofa", store: "LuxeHome Store", price_pi: 45.0, shape: 97, color: 95 },
        { id: "p2", title: "Nordic Green Velvet Couch", store: "Artisan Decor", price_pi: 38.5, shape: 92, color: 94 }
      ]
    },
    {
      label: "Round Oak Coffee Table",
      matches: [
        { id: "p3", title: "Minimalist Solid Oak Round Table", store: "WoodCraft", price_pi: 18.0, shape: 96, color: 98 }
      ]
    }
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) return alert("Please enter a design description first.");
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setDesignReady(true);
      setSelectedItem(0);
    }, 1200);
  };

  const handleBuyWithPi = (product) => {
    if (!window.Pi) return alert("Please open inside Pi Browser to test Pi Payments.");
    window.Pi.createPayment(
      {
        amount: product.price_pi,
        memo: `Visual AI Shop: ${product.title}`,
        metadata: { productId: product.id }
      },
      {
        onReadyForServerApproval: (paymentId) => console.log("Approve:", paymentId),
        onReadyForServerCompletion: (paymentId, txid) => alert(`Payment Completed! TxID: ${txid}`),
        onCancel: () => console.log("Payment Cancelled"),
        onError: (err) => console.error(err)
      }
    );
  };

  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "850px", margin: "0 auto", padding: "20px", color: "#1f2937" }}>
      <Head>
        <title>Visual AI Shop — Generative Visual Commerce</title>
        <script src="https://minepi.com"></script>
      </Head>

      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "2px solid #f3e8ff", paddingBottom: "14px", marginBottom: "20px" }}>
        <div>
          <h1 style={{ margin: 0, color: "#3b0764", fontSize: "22px" }}>Visual AI Shop</h1>
          <p style={{ margin: "4px 0 0", fontSize: "13px", color: "#6b7280" }}>Describe your design. Shop exact shape &amp; color matches with Pi.</p>
        </div>
        <button onClick={handlePiLogin} style={{ backgroundColor: "#581c87", color: "#fff", border: "none", padding: "10px 16px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
          {piUser ? `@${piUser.username}` : "Connect Pi Wallet"}
        </button>
      </header>

      <div style={{ display: "flex", gap: "10px", marginBottom: "24px" }}>
        <input
          type="text"
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="e.g., Modern living room with emerald velvet sofa and oak round table..."
          style={{ flex: 1, padding: "12px", borderRadius: "8px", border: "1px solid #d1d5db", fontSize: "14px" }}
        />
        <button onClick={handleGenerate} style={{ backgroundColor: "#f59e0b", color: "#fff", border: "none", padding: "12px 20px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
          {loading ? "Designing..." : "Generate AI"}
        </button>
      </div>

      {designReady && (
        <div>
          <div style={{ position: "relative", backgroundColor: "#f3e8ff", borderRadius: "12px", padding: "24px", textAlign: "center", border: "2px dashed #c084fc", marginBottom: "20px" }}>
            <p style={{ fontWeight: "bold", color: "#3b0764", marginBottom: "8px" }}>AI Generated Concept: "{prompt}"</p>
            <p style={{ fontSize: "13px", color: "#6b7280" }}>Tap a detected item hotspot below to inspect matching store inventory:</p>
            <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginTop: "14px", flexWrap: "wrap" }}>
              {demoCatalog.map((item, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedItem(index)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "20px",
                    border: "2px solid #f59e0b",
                    backgroundColor: selectedItem === index ? "#f59e0b" : "#fff",
                    color: selectedItem === index ? "#fff" : "#3b0764",
                    fontWeight: "bold",
                    cursor: "pointer"
                  }}
                >
                  + {item.label}
                </button>
              ))}
            </div>
          </div>

          <h3 style={{ color: "#3b0764" }}>Matched Products for: {demoCatalog[selectedItem].label}</h3>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: "16px" }}>
            {demoCatalog[selectedItem].matches.map((prod) => (
              <div key={prod.id} style={{ border: "1px solid #e5e7eb", borderRadius: "10px", padding: "16px", boxShadow: "0 2px 6px rgba(0,0,0,0.05)" }}>
                <div style={{ fontWeight: "bold", fontSize: "16px", marginBottom: "4px" }}>{prod.title}</div>
                <div style={{ fontSize: "12px", color: "#6b7280", marginBottom: "8px" }}>Store: {prod.store}</div>
                <div style={{ backgroundColor: "#ecfdf5", color: "#065f46", padding: "6px 10px", borderRadius: "6px", fontSize: "12px", fontWeight: "bold", marginBottom: "12px" }}>
                  Overall Match: {Math.round(0.7 * prod.shape + 0.3 * prod.color)}% (Shape: {prod.shape}% | Color: {prod.color}%)
                </div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: "18px", fontWeight: "bold", color: "#581c87" }}>{prod.price_pi} Pi</span>
                  <button onClick={() => handleBuyWithPi(prod)} style={{ backgroundColor: "#581c87", color: "#fff", border: "none", padding: "8px 16px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>
                    Buy with Pi
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

