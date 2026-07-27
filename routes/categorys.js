const router=require('express').Router();

const categoryController=require('../controller/categorys');

router.get('/',categoryController.getAll);

router.get('/:cid',categoryController.getByid);

router.delete('/:cid',categoryController.delete);

router.put('/:cid',categoryController.update);

router.post('/',categoryController.add)

module.exports=router;