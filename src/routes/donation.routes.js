import express from "express";
import stripe from "../config/stripe.js";

const router = express.Router();

/**
 * POST - Create Stripe Checkout Session
 */
router.post("/create-checkout-session", async (req, res) => {
  try {
    const { amount, donorName, donorEmail } = req.body;

    // amount = PKR / USD => Stripe me cents
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",

      customer_email: donorEmail,

      line_items: [
        {
          price_data: {
            currency: "usd", // ya "pkr" (agar enabled ho)
            product_data: {
              name: "Donation",
              description: `Donation by ${donorName}`,
            },
            unit_amount: amount * 100, // 10$ => 1000
          },
          quantity: 1,
        },
      ],

      success_url: `${process.env.CLIENT_URL}/donation-success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${process.env.CLIENT_URL}/donation-cancel`,
    });

    res.json({
      url: session.url, // 👈 frontend yahan redirect karega
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
});

export default router;
