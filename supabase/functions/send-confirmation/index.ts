import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

serve(async (req) => {
  const { email, full_name, center, preferred_date, preferred_time } = await req.json();

  const RESEND_API_KEY = Deno.env.get("RESEND_API_KEY");

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: "ABO <onboarding@resend.dev>",
      to: email,
      subject: "Confirmation de votre rendez-vous ABO",
      html: `
        <h2>Bonjour ${full_name}</h2>
        <p>Votre rendez-vous a bien été enregistré.</p>
        <p><strong>Centre :</strong> ${center}</p>
        <p><strong>Date :</strong> ${preferred_date}</p>
        <p><strong>Heure :</strong> ${preferred_time}</p>
        <br/>
        <p>Merci pour votre engagement ❤️</p>
      `,
    }),
  });

  return new Response(JSON.stringify({ success: true }), {
    headers: { "Content-Type": "application/json" },
  });
});