const express = require('express')
const router = express.Router()

import { Request, Response } from 'express';
import AuthController from "../controllers/AuthController";
import PaymentController from '../controllers/PaymentController';



let paymentController:any;
let authController:any;

// router.use((req:Request, res:Response, next:Function) => {
//     authController.loginVerify(req,res,next)    
// })


router.post('/', async (req:Request, res:Response) => {
    if(!req.body || !req.body.order_id || !req.body.payment_status || !req.body.payment_id){
        res.status(400).json("Dados inválidos!")    
    }else{
        paymentController.savePayment(req) 
        res.status(200).json("OK")
    }
    
});

module.exports = function (ctrl:PaymentController,authctrl:AuthController){
    paymentController = ctrl
    authController = authctrl
    return router
}