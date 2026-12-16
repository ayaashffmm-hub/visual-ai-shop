import React from "react";
import Head from "next/head";

export default function PrivacyPolicy() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "800px", margin: "0 auto", padding: "24px", lineHeight: "1.6", color: "#1f2937" }}>
      <Head>
        <title>Privacy Policy — Visual AI Shop</title>
      </Head>
      <h1 style={{ color: "#3b0764" }}>Privacy Policy</h1>
      <p><strong>Effective Date:</strong> December 2026</p>
      <p><strong>Visual AI Shop</strong> respects your privacy and is committed to protecting your personal information within the Pi Network ecosystem.</p>

      <h2 style={{ color: "#581c87", fontSize: "18px" }}>1. Information We Collect</h2>
      <ul>
        <li><strong>Pi Network Profile:</strong> When you connect your Pi Wallet, we access only your public Pi username and unique user identifier (UID) as authorized via the Pi SDK.</li>
        <li><strong>Design Prompts:</strong> Text prompts submitted to generate visual designs are processed solely to render images and match store products.</li>
        <li><strong>Transaction Records:</strong> Payment identifiers (Payment ID and TxID) are stored to verify and fulfill store purchases made with Pi.</li>
      </ul>

      <h2 style={{ color: "#581c87", fontSize: "18px" }}>2. How We Use Information</h2>
      <p>We use collected data strictly to authenticate users, generate personalized visual designs, match inventory by shape and color, and process Pi Network transactions. We never sell or rent your data to third parties.</p>

      <h2 style={{ color: "#581c87", fontSize: "18px" }}>3. Security &amp; Contact</h2>
      <p>All communications are encrypted via HTTPS. For privacy inquiries or data deletion requests, please contact the Visual AI Shop team through our official developer portal listing.</p>
    </div>
  );
}
