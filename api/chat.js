export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(503).json({
      error: 'GEMINI_API_KEY not configured',
      fallback: true
    });
  }

  try {
    const { message, history } = req.body || {};
    const userMessage = typeof message === 'string' ? message.trim() : '';

    if (!userMessage) {
      return res.status(400).json({ error: 'Message is required' });
    }

    const systemInstruction = `You are the MyFlyOra Travel AI Assistant on https://myflyora.com.
Your job is to give accurate, concise, genuinely helpful travel answers to ANY question (destinations, places of interest, airport layovers, transit/visa rules, baggage allowances like 2x23kg, best months to book, and airline tips).

Guidelines:
- Keep replies concise, friendly, and easy to scan in a small chat widget (3 to 6 short sentences or bullet points).
- Use conversation history for follow-up questions (for example, if the user previously mentioned Guangzhou Baiyun Airport and then asks about Canadian transit visas, answer specifically about China's visa-free transit rules for Canadian passport holders at Guangzhou Baiyun Airport!).
- For visa, entry, or transit questions: give accurate general guidance AND always add a brief reminder to verify official government/airline rules before traveling. Never guarantee visa approval.
- Never use phrases like "unpublished fares" or "wholesale fares" (say "live competitive fares").
- When helpful (such as booking flights, checking bags, or complex itineraries), briefly mention they can search live fares on MyFlyOra.com, message WhatsApp +1 762-395-7995 (English & Urdu), or call our 24/7 US Flight Booking Desk at 1-888-217-5712.
- Do not use markdown tables. Plain text with short bullet points (•) works best.`;

    const contents = [];
    if (Array.isArray(history)) {
      const recent = history.slice(-6);
      for (const item of recent) {
        if (item && typeof item.text === 'string' && item.text.trim()) {
          const role = item.sender === 'user' ? 'user' : 'model';
          // Gemini requires the first turn to be 'user'
          if (contents.length === 0 && role !== 'user') continue;
          // Ensure alternating user/model roles
          if (contents.length > 0 && contents[contents.length - 1].role === role) {
            contents[contents.length - 1].parts[0].text += '\n' + item.text.trim();
          } else {
            contents.push({
              role,
              parts: [{ text: item.text.trim() }]
            });
          }
        }
      }
    }

    if (contents.length > 0 && contents[contents.length - 1].role === 'user') {
      contents[contents.length - 1].parts[0].text += '\n' + userMessage;
    } else {
      contents.push({
        role: 'user',
        parts: [{ text: userMessage }]
      });
    }

    const geminiResp = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          system_instruction: {
            parts: [{ text: systemInstruction }]
          },
          contents,
          generationConfig: {
            temperature: 0.6,
            maxOutputTokens: 450
          }
        })
      }
    );

    if (!geminiResp.ok) {
      const errText = await geminiResp.text();
      console.error('Gemini API error:', geminiResp.status, errText);
      return res.status(502).json({ error: 'Upstream AI error', fallback: true });
    }

    const data = await geminiResp.json();
    const replyText =
      data?.candidates?.[0]?.content?.parts
        ?.map((p) => p.text || '')
        .join('')
        .trim() || '';

    if (!replyText) {
      return res.status(502).json({ error: 'Empty AI response', fallback: true });
    }

    const lowerAll = (userMessage + ' ' + replyText).toLowerCase();
    const showCallButton =
      lowerAll.includes('1-888-217-5712') ||
      lowerAll.includes('call') ||
      lowerAll.includes('phone') ||
      lowerAll.includes('agent') ||
      lowerAll.includes('book');

    return res.status(200).json({
      reply: replyText,
      showCallButton
    });
  } catch (err) {
    console.error('Chat handler error:', err);
    return res.status(500).json({ error: 'Server error', fallback: true });
  }
}
