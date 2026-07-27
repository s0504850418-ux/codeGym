const router=require('express').Router();

const levelController=require('../controller/level');

router.get('/',levelController.getAll);

router.get('/:lid',levelController.getByid);

router.delete('/:lid',levelController.delete);

router.put('/:lid',levelController.Update);

router.post('/',levelController.add);

module.exports=router;