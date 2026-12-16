import React from "react";
import Head from "next/head";

export default function TermsOfService() {
  return (
    <div style={{ fontFamily: "sans-serif", maxWidth: "800px", margin: "0 auto", padding: "24px", lineHeight: "1.6", color: "#1f2937" }}>
      <Head>
        <title>Terms of Service — Visual AI Shop</title>
      </Head>
      <h1 style={{ color: "#3b0764" }}>Terms of Service</h1>
      <p><strong>Effective Date:</strong> December 2026</p>
      <p>By accessing or using <strong>Visual AI Shop</strong> inside the Pi Browser or web, you agree to these Terms of Service.</p>

      <h2 style={{ color: "#581c87", fontSize: "18px" }}>1. Platform Purpose</h2>
      <p>Visual AI Shop provides AI-assisted visual concept generation and visual product matching across participating online stores using Pi cryptocurrency.</p>

      <h2 style={{ color: "#581c87", fontSize: "18px" }}>2. User Responsibilities</h2>
      <ul>
        <li>You agree not to submit unlawful, harmful, or copyright-infringing prompts.</li>
        <li>Product availability, shipping, and fulfillment are managed by the respective partner merchants listed on each product card.</li>
      </ul>

      <h2 style={{ color: "#581c87", fontSize: "18px" }}>3. Pi Network Payments</h2>
      <p>All transactions are processed securely through the official Pi SDK. During Testnet phases, transactions use Test-Pi and hold no real-world monetary value.</p>
    </div>
  );
}
