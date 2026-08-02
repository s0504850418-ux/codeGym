const router=require('express').Router();

const usercontroller=require('../controller/users');

router.post('/register',usercontroller.register);

router.post('/login',usercontroller.login);

module.exports=router;