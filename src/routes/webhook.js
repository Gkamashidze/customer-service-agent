import { Router } from 'express';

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

function handleIncoming(req, res) {
  console.log('Webhook payload:', JSON.stringify(req.body, null, 2));
  return res.status(200).json({ status: 'ok' });
}

router.get('/webhook/messenger', handleVerification);
router.post('/webhook/messenger', handleIncoming);

router.get('/webhook/whatsapp', handleVerification);
router.post('/webhook/whatsapp', handleIncoming);

export default router;
