import { Router } from 'express';
import auth from '../middleware/auth.js';
import { getProfile, updateProfile } from '../controllers/profileController.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
router.get('/', auth, asyncHandler(getProfile));
router.put('/', auth, asyncHandler(updateProfile));

export default router;
