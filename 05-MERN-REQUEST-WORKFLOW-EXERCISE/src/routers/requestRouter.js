const router = require('express').Router();
const { protect } = require('../middleware/authMiddleware');
const { authorize } = require('../middleware/roleMiddleware');
const {
  createRequest,
  listRequests,
  reviewRequest,
} = require('../controllers/requestController');

router.use(protect);
router.post('/', createRequest);
router.get('/', listRequests);
router.patch('/:id/review', authorize('admin'), reviewRequest);

module.exports = router;