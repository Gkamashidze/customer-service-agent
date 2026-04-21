import { Router } from 'express';
import { processMessage } from '../agent/agent.js';
import { sendMessage } from '../services/messenger.js';

const router = Router();

function handleVerification(req, res) {
  const mode = req.query['hub.mode'];
  const token = req.query['hub.verify_token'];
  const challenge = req.query['hub.challenge'];

  if (mode === 'subscribe' && token === process.env.META_VERIFY_TOKEN) {
    return res.status(200).send(challenge);
  }

  return res.status(403).json({ error: 'Verification failed' });
}

async function handleMessengerPost(req, res) {
  // Always respond 200 immediately — Meta requires it within 20s
  res.status(200).json({ status: 'ok' });

  try {
    const body = req.body;
    if (body.object !== 'page') return;

    for (const entry of body.entry ?? []) {
      for (const event of entry.messaging ?? []) {
        const senderId = event.sender?.id;
        const text = event.message?.text;

        if (!senderId || !text) continue;

        const { reply } = await processMessage({ message: text, clientContext: { platform: 'messenger', platformId: senderId } });

        if (reply) {
          await sendMessage(senderId, reply);
        }
      }
    }
  } catch (err) {
    console.error('Messenger webhook error:', err.message);
  }
}

router.get('/webhook/messenger', handleVerification);
router.post('/webhook/messenger', handleMessengerPost);

router.get('/webhook/whatsapp', handleVerification);
router.post('/webhook/whatsapp', (_req, res) => res.status(200).json({ status: 'ok' }));

export default router;
