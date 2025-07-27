import Authentication from "../../entities/authentication/Authentication";
import IService from "../../interfaces/InServices";
import IRepository from "../../interfaces/IRepository";

export default class CostumerAuthVerifyService implements IService<string,Object>{

    repo: IRepository;
    private JWT_SECRET:string = process.env.JWT_SECRET

    constructor(repo:IRepository){
        this.repo = repo
    }
       
    async execute(token:string): Object {

        const auth = new Authentication()
        return await auth.authorizate(token)

    }


    

}