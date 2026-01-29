const express = require('express');

const {createUser,getUser,getUserByID,updateUser}=require('../controller/userController');

const router=express.Router();

router.post('/add-users',createUser);
router.get('/get-all',getUser);
router.get('/get-user/:id',getUserByID);
router.put('/update-user/:id',updateUser);

module.exports=router;