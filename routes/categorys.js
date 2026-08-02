const router=require('express').Router();

const auth=require('../middleware/auth');

const categoryController=require('../controller/categorys');

router.get('/',categoryController.getAll);

router.get('/:cid',categoryController.getByid);

router.delete('/:cid',auth,categoryController.delete);

router.put('/:cid',auth,categoryController.update);

router.post('/',auth,categoryController.add)

module.exports=router;