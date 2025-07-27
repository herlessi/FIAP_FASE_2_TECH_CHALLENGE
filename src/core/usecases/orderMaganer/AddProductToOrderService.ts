import OrderManager from "../../entities/orderManager/OrderManager";
import IService from "../../interfaces/InServices";
import IOrderRepository from "../../interfaces/IOrderRepository";

export default class AddProductToOrderService implements IService<Object,Promise<Array<Object>>>{

    repo: IOrderRepository;

    constructor(repo:IOrderRepository){
        this.repo = repo
    }
       
    async execute(data:Object): Promise<Array<Object>> {

        return new Promise((resolve, reject) => {

            let retorno = null;
            
                const orderManager = new OrderManager(this.repo)
                orderManager.addProductToOrder(data).then((result) => {
                    resolve(result);
                }).catch((error) => {
                    console.error("Error adding product to order:", error); 
                    reject(error);
                })
        })
        
        
    }


    

}