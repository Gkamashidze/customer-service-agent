const GRAPH_API_URL = 'https://graph.facebook.com/v19.0/me/messages';

export async function sendMessage(recipientId, text) {
  const response = await fetch(GRAPH_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.META_ACCESS_TOKEN}`,
    },
    body: JSON.stringify({
      recipient: { id: recipientId },
      message: { text },
    }),
  });

  if (!response.ok) {
    const err = await response.json().catch(() => ({}));
    throw new Error(`Messenger API error ${response.status}: ${JSON.stringify(err)}`);
  }

  return response.json();
}
