export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { orderId, amountRupees, customerEmail, notes = {} } = req.body || {};
    const amountPaise = Math.round(Number(amountRupees) * 100);

    if (!orderId || !Number.isFinite(amountPaise) || amountPaise < 100) {
      return res.status(400).json({ error: "Invalid orderId or amount" });
    }

    const keyId = process.env.RAZORPAY_KEY_ID;
    const keySecret = process.env.RAZORPAY_KEY_SECRET;
    if (!keyId || !keySecret) {
      return res.status(500).json({ error: "Payment keys not configured" });
    }

    const auth = Buffer.from(`${keyId}:${keySecret}`).toString("base64");
    const rzRes = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt: String(orderId).slice(0, 40),
        notes: {
          ...notes,
          supabase_order_id: String(orderId),
          customer_email: customerEmail || "",
        },
      }),
    });

    const rzData = await rzRes.json();
    if (!rzRes.ok) {
      return res.status(502).json({ error: rzData?.error?.description || "Razorpay order failed" });
    }

    return res.status(200).json({
      keyId,
      razorpayOrderId: rzData.id,
      amount: rzData.amount,
      currency: rzData.currency,
    });
  } catch (err) {
    return res.status(500).json({ error: err.message || "Server error" });
  }
}