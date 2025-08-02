import IPaymentRepository from "../../../core/interfaces/IPaymentRepository";

const config = require('../../../../knexfile.js');

export default class PaymentRepositoryPG implements IPaymentRepository{
    
    
    private dbpg = require('knex')(config.desenvolvimento);

    savePayment(data:Object): Promise<Array<Object>> {

        return new Promise((resolve, reject) => {
            // let code_status = 0;
            // if(data.card_number == '1111111111111111'){
            //     code_status = 1
            // }

            let code_status = null;
            if(!data.payment_status){
                code_status = null;
            }else{
                if(data.payment_status && data.payment_status.toUpperCase() == "PAGO"){
                    code_status = 1
                }else{
                    code_status = 0
                }
            }

            if(data.payment_id){
                this.dbpg('order_payments').update({fl_status: code_status}).where({id:data.payment_id}).returning('*')
                .then((resp) => {
                    resolve(Array.from(resp));
                }).catch((error: any) => {
                    console.error("Error updating user:", error); 
                    reject(false)
                });
            }else{
                this.dbpg('order_payments').insert({
                    order_id: data.order_id,    
                    fl_status: code_status,
                    payment_data: data}).returning('*')
                .then((resp) => {
                    resolve(Array.from(resp));
                }).catch((error: any) => {
                    console.error("Error inserting user:", error); 
                    reject(false)
                });
            }
        })

    }

    getPaymentOrderListService(data:Object): Promise<Array<Object>> {

        return new Promise((resolve, reject) => {
            this.dbpg('order_payments').select('*').where({order_id: data.order_id})
            .then((rows: any) => {
                resolve(Array.from(rows));
            }).catch((error: any) => {
                console.error("Error listing products by category:", error); 
                reject(false)
            });
        })

    }

    
 
}