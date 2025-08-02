import IService from "../../interfaces/InServices";
import IOrderRepository from "../../interfaces/IOrderRepository";

export default class UserOrdersByStatus implements IService<Object,Promise<Array<Object>>>{

    repo: IOrderRepository;
    
    constructor(repo:IOrderRepository){
        this.repo = repo
    }

    async execute(input: Object): Promise<Object[]> {
        return await this.repo.listOrders(input)
    }


}