import express from 'express';
import { body, validationResult } from 'express-validator';

const router = express.Router();

// Promo codes database (in production, this would be in MongoDB)
const promoCodes = {
  'SAVE10': { type: 'percentage', value: 10, description: '10% off' },
  'FLAT100': { type: 'fixed', value: 100, description: '₹100 off' },
  'WELCOME20': { type: 'percentage', value: 20, description: '20% off for new users' },
  'SUMMER15': { type: 'percentage', value: 15, description: '15% summer discount' }
};

// POST /api/promo/validate - Validate promo code
router.post(
  '/validate',
  [
    body('promoCode').trim().notEmpty().withMessage('Promo code is required'),
    body('amount').isNumeric().withMessage('Amount must be a number')
  ],
  async (req, res) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { promoCode, amount } = req.body;
      const code = promoCode.toUpperCase();

      const promo = promoCodes[code];

      if (!promo) {
        return res.status(400).json({
          success: false,
          message: 'Invalid promo code'
        });
      }

      let discount = 0;
      if (promo.type === 'percentage') {
        discount = (amount * promo.value) / 100;
      } else if (promo.type === 'fixed') {
        discount = Math.min(promo.value, amount);
      }

      const finalAmount = Math.max(0, amount - discount);

      res.json({
        success: true,
        message: 'Promo code applied successfully',
        data: {
          code: code,
          description: promo.description,
          discount: discount,
          finalAmount: finalAmount
        }
      });
    } catch (error) {
      console.error('Error validating promo code:', error);
      res.status(500).json({
        success: false,
        message: 'Error validating promo code',
        error: error.message
      });
    }
  }
);

export default router;
