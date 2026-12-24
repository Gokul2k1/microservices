const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/admin');

//^ router.get('getuser', getUsers);
router.post('/createUser', userController.createUser);
router.post('/login', userController.login);
router.get('/getUser', auth, userController.getUser);
router.post('/updateUser',auth, userController.updateUser);
router.post('/deleteUser', auth,adminAuth,userController.deleteUser);
router.post('/logout', auth, userController.logout);


module.exports = router;