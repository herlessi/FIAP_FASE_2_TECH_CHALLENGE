import IRepository from "../../core/interfaces/IRepository";
import PaymentOrderListService from "../../core/usecases/orderMaganer/PaymentOrderListService";
import PaymentSaveService from "../../core/usecases/orderMaganer/PaymentSaveService";
import WebHookPaymentNotificationSaveService from "../../core/usecases/webHook/WebHookPaymentNotificationSaveService";

export default class PaymentController{

    repo: IRepository;

    constructor(repo:IRepository){
        this.repo = repo
    }

    public async savePayment(req:Request):any{
        let data = {}
        if(req.body) {
            data = req.body
        }
        
        const paymentSaveService = new PaymentSaveService(this.repo)
        let retorno =  await paymentSaveService.execute(data).then(res => res).catch(err => err)
        return retorno
    }

    public async listPaymentOrder(req:Request):any{
        let data = {}
        if(req.params) {
            data = req.params
        }
        
        const paymentSaveService = new PaymentOrderListService(this.repo)
        let retorno =  await paymentSaveService.execute(data).then(res => res).catch(err => err)
        return retorno
    }

        
   

}