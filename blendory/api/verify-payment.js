import crypto from "crypto";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const {
      orderId,
      kind,
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
    } = req.body || {};

    if (!orderId || !razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ error: "Missing payment verification fields" });
    }

    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keySecret) {
      return res.status(500).json({ error: "Server keys not configured" });
    }

    // 1. Verify Razorpay signature
    const expectedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${razorpay_order_id}|${razorpay_payment_id}`)
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ error: "Invalid payment signature" });
    }

    // 2. Memberships are inserted by the client after signature verification
    if (kind === "membership") {
      return res.status(200).json({ verified: true, paymentId: razorpay_payment_id });
    }

    // 3. Regular orders: mark paid in Supabase and store payment ID
    const supabaseUrl = process.env.SUPABASE_URL;
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
    if (!supabaseUrl || !serviceRoleKey) {
      return res.status(500).json({ error: "Server keys not configured" });
    }

    const updateRes = await fetch(
      `${supabaseUrl}/rest/v1/orders?id=eq.${encodeURIComponent(orderId)}`,
      {
        method: "PATCH",
        headers: {
          apikey: serviceRoleKey,
          Authorization: `Bearer ${serviceRoleKey}`,
          "Content-Type": "application/json",
          Prefer: "return=representation",
        },
        body: JSON.stringify({
          status: "paid",
          razorpay_payment_id,
        }),
      }
    );

    if (!updateRes.ok) {
      const errText = await updateRes.text();
      return res.status(502).json({ error: `Failed to update order: ${errText}` });
    }

    const updatedRows = await updateRes.json();
    if (!Array.isArray(updatedRows) || updatedRows.length === 0) {
      return res.status(404).json({ error: "Order not found to update" });
    }

    return res.status(200).json({ verified: true, paymentId: razorpay_payment_id });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
}