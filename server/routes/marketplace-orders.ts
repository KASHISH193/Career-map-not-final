import { Router, Response } from 'express';
import { authenticate, AuthenticatedRequest } from '../middleware/auth';
import { marketplaceItems } from './marketplace';

interface CartItem { itemId: string; qty: number; }
interface Address { name: string; phone: string; street: string; city: string; area?: string; }
interface Order { id: string; userId: string; items: Array<CartItem & { price: number; title: string }>; total: number; address: Address; paymentMethod: 'cod'; status: 'placed' | 'shipped' | 'delivered' | 'cancelled'; createdAt: string; }

const router = Router();
const carts = new Map<string, CartItem[]>();
const ordersByUser = new Map<string, Order[]>();

router.get('/cart', authenticate, (req: AuthenticatedRequest, res: Response) => {
  const userId = String(req.user!._id);
  const cart = carts.get(userId) || [];
  const detailed = cart.map(ci => {
    const item = marketplaceItems.find(m => m.id === ci.itemId);
    return { ...ci, item };
  });
  res.json({ success: true, data: detailed });
});

router.post('/cart', authenticate, (req: AuthenticatedRequest, res: Response) => {
  const userId = String(req.user!._id);
  const { itemId, qty } = req.body as CartItem;
  if (!itemId || !qty || qty < 1) return res.status(400).json({ success: false, message: 'itemId and qty>=1 required' });
  const item = marketplaceItems.find(m => m.id === itemId);
  if (!item) return res.status(404).json({ success: false, message: 'Item not found' });
  const cart = carts.get(userId) || [];
  const idx = cart.findIndex(c => c.itemId === itemId);
  if (idx >= 0) cart[idx].qty += qty; else cart.push({ itemId, qty });
  carts.set(userId, cart);
  res.status(201).json({ success: true, message: 'Added to cart', data: cart });
});

router.delete('/cart/:itemId', authenticate, (req: AuthenticatedRequest, res: Response) => {
  const userId = String(req.user!._id);
  const { itemId } = req.params;
  const cart = (carts.get(userId) || []).filter(c => c.itemId !== itemId);
  carts.set(userId, cart);
  res.json({ success: true, message: 'Removed from cart', data: cart });
});

router.post('/orders', authenticate, (req: AuthenticatedRequest, res: Response) => {
  const userId = String(req.user!._id);
  const { address, paymentMethod } = req.body as { address: Address; paymentMethod: 'cod' };
  if (!address || !address.name || !address.phone || !address.street || !address.city) {
    return res.status(400).json({ success: false, message: 'Invalid address' });
  }
  if (paymentMethod !== 'cod') return res.status(400).json({ success: false, message: 'Only COD supported' });
  const cart = carts.get(userId) || [];
  if (cart.length === 0) return res.status(400).json({ success: false, message: 'Cart is empty' });
  const items = cart.map(ci => {
    const item = marketplaceItems.find(m => m.id === ci.itemId)!;
    return { ...ci, price: item.price, title: item.title };
  });
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const order: Order = { id: `ord-${Date.now()}`, userId, items, total, address, paymentMethod: 'cod', status: 'placed', createdAt: new Date().toISOString() };
  const list = ordersByUser.get(userId) || [];
  list.unshift(order);
  ordersByUser.set(userId, list);
  carts.set(userId, []);
  res.status(201).json({ success: true, message: 'Order placed (COD)', data: order });
});

router.get('/orders', authenticate, (req: AuthenticatedRequest, res: Response) => {
  const userId = String(req.user!._id);
  const list = ordersByUser.get(userId) || [];
  res.json({ success: true, data: list });
});

export default router;
