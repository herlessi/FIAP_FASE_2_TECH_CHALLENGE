import OrderRepositoryPG from "../../../infra/repositories/postgres/OrderRepositoryPG";
import IService from "../../interfaces/InServices";
import IPaymentRepository from "../../interfaces/IPaymentRepository";
import SetStatusOrderService from "./SetStatusOrderService";

export default class PaymentOrderListService implements IService<Object,Promise<Array<Object>>>{

    repo: IPaymentRepository;

    constructor(repo:IPaymentRepository){
        this.repo = repo
    }
       
    async execute(data:Object): Promise<Array<Object>> {

        return await this.repo.getPaymentOrderListService(data).then(resp=>{
            if(resp.length > 0){
                for(let i = 0,len = resp.length; i < len; i++){
                    resp[i].payment_data = JSON.parse(resp[i].payment_data)
                    if(resp[i].fl_status == 1){
                        resp[i].fl_status = "Aprovado"
                    }else{
                        resp[i].fl_status = "Negado"
                    }
                }
            }
            return {
                        code:200,
                        message:resp
                    }
        }).catch(error=>{
            return {
                        code:400,
                        message:error
                    }
        })
        
    }


    

}