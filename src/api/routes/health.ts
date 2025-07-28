const express = require('express')
const router = express.Router()

router.get('/', async (req:Request, res:Response) => {
      res.status(200).json("ok")
});


module.exports = function (){
    return router
}