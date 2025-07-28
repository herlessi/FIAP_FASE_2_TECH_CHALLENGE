import AUser from "../../../core/entities/shared/Abstracts/AUser";
import Helper from "../../../core/entities/shared/Helper";
import IRepository from "../../../core/interfaces/IRepository";

const config = require('../../../../knexfile.js');

export default class CustomerRepositoryPG implements IRepository{
    
    private dbpg = require('knex')(config.desenvolvimento);

    save(user:AUser): Promise<Array<Object>> {
        console.log('config.desenvolvimento>>>> save >>> ',config.desenvolvimento)
        let obj = Helper.cleanObject(user)

        return new Promise((resolve, reject) => {
            this.dbpg('customer').insert(obj).returning('*')
            .then((resp) => {
                resolve(Array.from(resp));
            }).catch((error: any) => {
                console.error("Error inserting user:", error); 
                reject(false)
            });
        })

    }

    update(user:AUser): Promise<Array<Object>> {

        let obj = Helper.cleanObject(user)

        return new Promise((resolve, reject) => {
            this.dbpg('customer').update(obj).where({id:obj.id}).returning('*')
            .then((resp) => {
                resolve(Array.from(resp));
            }).catch((error: any) => {
                console.error("Error inserting user:", error); 
                reject(false)
            });
        })

    }

    delete(user:AUser): Promise<Array<Object>> {

        let obj = Helper.cleanObject(user)

        return new Promise((resolve, reject) => {
            this.dbpg('customer').update({fl_status:false}).where({id:obj.id}).returning('*')
            .then((resp) => {
                resolve(Array.from(resp));
            }).catch((error: any) => {
                console.error("Error inserting user:", error); 
                reject(false)
            });
        })

    }

    list(user: Object): Promise<Array<Object>> {
        return new Promise((resolve, reject) => {

            if(user.id || user.cpf || user.name || user.email){

                let obj = Helper.cleanObject(user)
            
                this.dbpg('customer').select('*').where(obj)
                .then((rows: any) => {
                    resolve(Array.from(rows));
                }).catch((error: any) => {
                    console.error("Error inserting user:", error); 
                    reject(false)
                });

            }else{
                this.dbpg('customer').select('*')
                .then((rows: any) => {
                    resolve(Array.from(rows));
                }).catch((error: any) => {
                    console.error("Error inserting user:", error); 
                    reject(false)
                });
            }

        })
    }
 
}