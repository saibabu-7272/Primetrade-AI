import { Router } from 'express';
import auth from '../middleware/auth.js';
import { createPost, listPosts, getPost, updatePost, deletePost } from '../controllers/postController.js';
import asyncHandler from '../utils/asyncHandler.js';

const router = Router();
router.get('/', auth, asyncHandler(listPosts));
router.post('/', auth, asyncHandler(createPost));
router.get('/:id', auth, asyncHandler(getPost));
router.put('/:id', auth, asyncHandler(updatePost));
router.delete('/:id', auth, asyncHandler(deletePost));

export default router;
