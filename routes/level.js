const router=require('express').Router();

const auth=require('../middleware/auth');

const levelController=require('../controller/level');

router.get('/',levelController.getAll);

router.get('/:lid',levelController.getByid);

router.delete('/:lid',auth ,levelController.delete);

router.put('/:lid',auth,levelController.Update);

router.post('/',auth,levelController.add);

module.exports=router;