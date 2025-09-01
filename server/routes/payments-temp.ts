import { Router, Response } from 'express';
import { PaymentResponse, PaymentTransaction } from '../../shared/agreements';
import { verifyToken, JwtPayload } from '../utils/jwt';

interface TempTransaction extends PaymentTransaction {}

const transactionsByAgreement = new Map<string, TempTransaction[]>();

const router = Router();

const authenticate = (req: any, res: any, next: any) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ success: false, message: 'Access denied. No token provided.' });
    }
    const token = authHeader.substring(7);
    const decoded: JwtPayload = verifyToken(token);
    req.user = { id: decoded.userId };
    next();
  } catch (e) {
    return res.status(401).json({ success: false, message: 'Invalid token.' });
  }
};

router.post('/process', authenticate, (req: any, res: Response<PaymentResponse>) => {
  const { agreementId, amount, currency, paymentMethod } = req.body as { agreementId: string; amount: number; currency: string; paymentMethod: any };
  if (!agreementId || !amount || !currency || !paymentMethod) {
    return res.status(400).json({ success: false, message: 'Missing payment fields' });
  }

  const tx: TempTransaction = {
    _id: `pay-${Date.now()}`,
    agreementId,
    type: 'payment',
    amount,
    currency,
    status: 'completed',
    paymentMethod,
    escrowDetails: {
      escrowId: `escrow-${Date.now()}`,
      heldAmount: amount,
      releaseConditions: [
        { type: 'session_completion', description: 'All sessions completed', met: false },
        { type: 'time_based', description: '14 days after last session', met: false }
      ],
      disputeDeadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000),
      status: 'held'
    },
    createdAt: new Date(),
    processedAt: new Date()
  };

  const list = transactionsByAgreement.get(agreementId) || [];
  list.unshift(tx);
  transactionsByAgreement.set(agreementId, list);

  res.json({ success: true, message: 'Payment processed (temporary mode)', data: { transaction: tx } });
});

router.get('/history/:agreementId', authenticate, (req: any, res: Response) => {
  const { agreementId } = req.params;
  const list = transactionsByAgreement.get(agreementId) || [];
  res.json({ success: true, message: 'Payment history (temporary mode)', data: list });
});

export default router;
