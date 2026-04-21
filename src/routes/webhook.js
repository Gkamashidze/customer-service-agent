import { Router } from 'express';

const router = Router();

// Phase 2: Facebook Messenger webhook
router.get('/webhook/messenger', (_req, res) => {
  res.status(501).json({ error: 'Messenger webhook not yet implemented (Phase 2)' });
});

router.post('/webhook/messenger', (_req, res) => {
  res.status(501).json({ error: 'Messenger webhook not yet implemented (Phase 2)' });
});

// Phase 2: WhatsApp Business webhook
router.get('/webhook/whatsapp', (_req, res) => {
  res.status(501).json({ error: 'WhatsApp webhook not yet implemented (Phase 2)' });
});

router.post('/webhook/whatsapp', (_req, res) => {
  res.status(501).json({ error: 'WhatsApp webhook not yet implemented (Phase 2)' });
});

export default router;
