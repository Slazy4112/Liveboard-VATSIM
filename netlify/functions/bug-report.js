export default async (req) => {
  if (req.method !== "POST") {
    return new Response("Method not allowed", { status: 405 });
  }

  const webhook = process.env.DISCORD_BUG_WEBHOOK;
  if (!webhook) {
    return new Response("Bug report service is not configured", { status: 503 });
  }

  let payload;
  try {
    payload = await req.json();
  } catch {
    return new Response("Invalid JSON", { status: 400 });
  }

  const reason = typeof payload.reason === "string" ? payload.reason.trim() : "";
  const discordUser = typeof payload.discordUser === "string" ? payload.discordUser.trim() : "";
  if (!reason || reason.length > 1500 || discordUser.length > 80) {
    return new Response("Invalid report", { status: 400 });
  }

  const message = {
    username: "VATSIM Liveboard Bug Reports",
    allowed_mentions: { parse: [] },
    embeds: [{
      title: "⚑ New Liveboard Bug Report",
      color: 14136711,
      fields: [
        { name: "Discord User", value: discordUser ? discordUser.slice(0, 80) : "Not provided", inline: false },
        { name: "Reason", value: reason.slice(0, 1500), inline: false }
      ],
      timestamp: new Date().toISOString()
    }]
  };

  try {
    const discordResponse = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(message)
    });
    if (!discordResponse.ok) {
      return new Response("Discord delivery failed", { status: 502 });
    }
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch {
    return new Response("Could not reach Discord", { status: 502 });
  }
};
