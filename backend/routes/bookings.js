import express from 'express';
import { body, validationResult } from 'express-validator';
import Booking from '../models/Booking.js';
import Experience from '../models/Experience.js';

const router = express.Router();

// POST /api/bookings - Create a new booking
router.post(
  '/',
  [
    body('experienceId').notEmpty().withMessage('Experience ID is required'),
    body('slotId').notEmpty().withMessage('Slot ID is required'),
    body('customerInfo.name').trim().notEmpty().withMessage('Name is required'),
    body('customerInfo.email').isEmail().withMessage('Valid email is required'),
    body('customerInfo.phone').trim().notEmpty().withMessage('Phone is required'),
    body('numberOfPeople').isInt({ min: 1 }).withMessage('Number of people must be at least 1')
  ],
  async (req, res) => {
    try {
      // Validate request
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { experienceId, slotId, customerInfo, numberOfPeople, promoCode } = req.body;

      // Find experience and slot
      const experience = await Experience.findById(experienceId);
      if (!experience) {
        return res.status(404).json({
          success: false,
          message: 'Experience not found'
        });
      }

      const slot = experience.slots.id(slotId);
      if (!slot) {
        return res.status(404).json({
          success: false,
          message: 'Slot not found'
        });
      }

      // Check if slot has enough available spots
      if (slot.availableSpots < numberOfPeople) {
        return res.status(400).json({
          success: false,
          message: `Only ${slot.availableSpots} spots available`
        });
      }

      // Check if slot date is in the future
      if (new Date(slot.date) < new Date()) {
        return res.status(400).json({
          success: false,
          message: 'Cannot book past slots'
        });
      }

      // Calculate pricing
      const totalAmount = slot.price * numberOfPeople;
      let discount = 0;

      // Apply promo code if provided
      if (promoCode) {
        const promoResult = validatePromoCode(promoCode, totalAmount);
        if (promoResult.valid) {
          discount = promoResult.discount;
        }
      }

      const finalAmount = totalAmount - discount;

      // Create booking
      const booking = new Booking({
        experienceId,
        slotId,
        customerInfo,
        numberOfPeople,
        totalAmount,
        promoCode: promoCode || undefined,
        discount,
        finalAmount
      });

      // Update slot availability
      slot.availableSpots -= numberOfPeople;
      await experience.save();

      await booking.save();

      res.status(201).json({
        success: true,
        message: 'Booking created successfully',
        data: booking
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      res.status(500).json({
        success: false,
        message: 'Error creating booking',
        error: error.message
      });
    }
  }
);

// Helper function to validate promo codes
function validatePromoCode(code, amount) {
  const promoCodes = {
    'SAVE10': { type: 'percentage', value: 10 },
    'FLAT100': { type: 'fixed', value: 100 },
    'WELCOME20': { type: 'percentage', value: 20 },
    'SUMMER15': { type: 'percentage', value: 15 }
  };

  const promo = promoCodes[code.toUpperCase()];
  if (!promo) {
    return { valid: false, discount: 0 };
  }

  let discount = 0;
  if (promo.type === 'percentage') {
    discount = (amount * promo.value) / 100;
  } else if (promo.type === 'fixed') {
    discount = Math.min(promo.value, amount);
  }

  return { valid: true, discount };
}

export default router;
