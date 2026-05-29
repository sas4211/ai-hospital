import { NextResponse } from 'next/server';
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
  systemInstruction: "You are a professional WhatsApp clinic receptionist for 'Doctor AI Clinic'. Assist with bookings and info.",
});

// Verification for Meta Webhook
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const mode = searchParams.get('hub.mode');
  const token = searchParams.get('hub.verify_token');
  const challenge = searchParams.get('hub.challenge');

  if (mode && token) {
    if (mode === 'subscribe' && token === process.env.WHATSAPP_VERIFY_TOKEN) {
      return new Response(challenge || "", { status: 200 });
    }
    return new Response('Forbidden', { status: 403 });
  }
  return new Response('Bad Request', { status: 400 });
}

// Handling Incoming Messages
export async function POST(req: Request) {
  try {
    const body = await req.json();

    if (body.object === 'whatsapp_business_account') {
      const entry = body.entry?.[0];
      const changes = entry?.changes?.[0];
      const value = changes?.value;
      const message = value?.messages?.[0];

      if (message) {
        const from = message.from;
        const text = message.text?.body;

        if (text) {
          const chat = model.startChat({ history: [] });
          const result = await chat.sendMessage(text);
          const aiResponse = result.response.text();

          await sendWhatsAppMessage(from, aiResponse);
        }
      }
      return NextResponse.json({ status: 'ok' });
    }

    return NextResponse.json({ status: 'not a whatsapp event' }, { status: 404 });
  } catch (error: unknown) {
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred";
    console.error('WhatsApp Webhook Error:', error);
    return NextResponse.json({ error: errorMessage }, { status: 500 });
  }
}

async function sendWhatsAppMessage(to: string, text: string) {
  const url = `https://graph.facebook.com/v17.0/${process.env.WHATSAPP_PHONE_NUMBER_ID}/messages`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${process.env.WHATSAPP_ACCESS_TOKEN}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      messaging_product: 'whatsapp',
      to: to,
      type: 'text',
      text: { body: text },
    }),
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('WhatsApp API Send Error:', errorData);
    throw new Error('Failed to send WhatsApp message');
  }
}
