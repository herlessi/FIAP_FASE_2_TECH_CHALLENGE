
import Product from "../../core/entities/Product";
import IRepository from "../../core/interfaces/IRepository";
import ProductDeleteService from "../../core/usecases/adminManager/ProductDeleteService";
import ProductListService from "../../core/usecases/adminManager/ProductListService";
import ProductSaveService from "../../core/usecases/adminManager/ProductSaveService";
import ProductUpdateService from "../../core/usecases/adminManager/ProductUpdateService";

export default class AdminProductController{

    repo: IRepository;

    constructor(repo:IRepository){
        this.repo = repo
    }


    async list(req:Request):any{
        let data = {}

        if(req.query) {
            data = req.query
        }
   
        
        const productListService = new ProductListService(this.repo)
        const prod = new Product(data.id,data.category_id,data.name,data.price,null,null)
        let retorno = await productListService.execute(prod)
        return retorno
    }

    async save(req:Request):any{

        let data = req.body
        if(!data){
            return {
                status: 400,
                message: "Dados não informados"
            }
        }
        
        if(!data.category_id){
            return {
                status: 400,
                message: "category_id é obrigatório"
            }
        }

        if(!data.name){
            return {
                status: 400,
                message: "name é obrigatório"
            }
        }

        if(!data.price){
            return {
                status: 400,
                message: "price é obrigatório"
            }
        }
        
       
        
        
        const productSaveService = new ProductSaveService(this.repo)
        let retorno = await productSaveService.execute(new Product(data.id,data.category_id,data.name,data.price,null,null))
        return retorno
    }

    async update(req:Request):any{

        let data = req.body
        if(!data){
            return {
                status: 400,
                message: "Dados não informados"
            }
        }
        
        if(!data.id){
            return {
                status: 400,
                message: "ID é obrigatório"
            }
        }
         
        
        const userUpdateService = new ProductUpdateService(this.repo)
        let retorno = await userUpdateService.execute(new Product(data.id,data.category_id,data.name,data.price,null,null))
        return retorno
    }

    async delete(req:Request):any{

        let data = req.query
        if(!data){
            return {
                status: 400,
                message: "Dados não informados"
            }
        }
        
        if(!data.id){
            return {
                status: 400,
                message: "ID é obrigatório"
            }
        }
        
        
        const userDeleteService = new ProductDeleteService(this.repo)
        let retorno = await userDeleteService.execute(new Product(data.id,data.category_id,data.name,data.price,null,null))
        return retorno
    }
       
   

}