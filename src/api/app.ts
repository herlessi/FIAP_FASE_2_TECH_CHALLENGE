
// import SenderEmail from "../../src2/adapters/drivens/notification/SenderEmail";
// import AdminRepositoryPG from "../../src2/adapters/drivens/repository/postgres/AdminRepositoryPG";
// import CustomerRepositoryPG from "../../src2/adapters/drivens/repository/postgres/CustomerRepositoryPG";
// import OrderRepositoryPG from "../../src2/adapters/drivens/repository/postgres/OrderRepositoryPG";
// import PaymentRepositoryPG from "../../src2/adapters/drivens/repository/postgres/PaymentRepositoryPG";
// import ProductRepositoryPG from "../../src2/adapters/drivens/repository/postgres/ProductRepositoryPG";
// import UserRepositoryPG from "../../src2/adapters/drivens/repository/postgres/UserRepositoryPG";
// import { INotification } from "../core/interfaces/INotification";
// import IRepository from "../core/interfaces/IRepository";
// import AdminAuthController from "../infra/controllers/AdminAuthController";
// import AdminCustomerController from "../infra/controllers/AdminCustomerController";
// import AdminProductController from "../infra/controllers/AdminProductController";
// import AdminUserController from "../infra/controllers/AdminUserController";
// import AuthController from "../infra/controllers/AuthController";
// import CustomerController from "../infra/controllers/CustomerController";
// import OrderController from "../infra/controllers/OrderController";
// import PaymentController from "../infra/controllers/PaymentController";

import { INotification } from "../core/interfaces/INotification";
import IRepository from "../core/interfaces/IRepository";
import AdminAuthController from "../infra/controllers/AdminAuthController";
import AdminCustomerController from "../infra/controllers/AdminCustomerController";
import AdminProductController from "../infra/controllers/AdminProductController";
import AdminUserController from "../infra/controllers/AdminUserController";
import AuthController from "../infra/controllers/AuthController";
import CustomerController from "../infra/controllers/CustomerController";
import OrderController from "../infra/controllers/OrderController";
import PaymentController from "../infra/controllers/PaymentController";
import ProductionController from "../infra/controllers/ProductionController";
import SenderEmail from "../infra/notification/SenderEmail";
import AdminRepositoryPG from "../infra/repositories/postgres/AdminRepositoryPG";
import CustomerRepositoryPG from "../infra/repositories/postgres/CustomerRepositoryPG";
import OrderRepositoryPG from "../infra/repositories/postgres/OrderRepositoryPG";
import PaymentRepositoryPG from "../infra/repositories/postgres/PaymentRepositoryPG";
import ProductRepositoryPG from "../infra/repositories/postgres/ProductRepositoryPG";
import UserRepositoryPG from "../infra/repositories/postgres/UserRepositoryPG";

// import ProductionController from "../infra/controllers/ProductionController";
require('dotenv').config()

const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
// carregado via docker compose
const PORT = process.env.PORTA;

// Middlewares
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Rotas
app.use('/health', require('./routes/health')());

const authrepo:IRepository = new CustomerRepositoryPG()
const authCtrl:AuthController = new AuthController(authrepo)
app.use('/auth',   require('./routes/authRoute')(authCtrl));

const adminauthrepo:IRepository = new AdminRepositoryPG()
const adminAuthCtrl:AdminAuthController = new AdminAuthController(adminauthrepo)
app.use('/auth/admin', require('./routes/adminAuthRoute')(adminAuthCtrl));


const repo:IRepository = new CustomerRepositoryPG();
const ctrl:CustomerController = new CustomerController(repo)
app.use('/customer', require('./routes/customerRoute')(ctrl,authCtrl));

const orderrepo:IRepository = new OrderRepositoryPG();
const orderctrl:OrderController = new OrderController(orderrepo)
app.use('/order',require('./routes/orderRoute')(orderctrl,authCtrl));

const paymentrepo:IRepository = new PaymentRepositoryPG();
const paymentctrl:PaymentController = new PaymentController(paymentrepo)
app.use('/payment',require('./routes/paymentRoute')(paymentctrl,authCtrl));

app.use('/webhook/payment',require('./routes/webhookPayment')(paymentctrl,authCtrl));

// orderrepo = aproveitando o repositorio do mesmo contexto
const prodNotification:INotification = new SenderEmail()
const prodctrl:ProductionController = new ProductionController(orderrepo,prodNotification)
app.use('/production',require('./routes/productionRoute')(prodctrl,authCtrl,prodNotification));


const adminCustomerRepo:IRepository = new CustomerRepositoryPG();
const adminCustomerCtrl:AdminCustomerController = new AdminCustomerController(adminCustomerRepo)
app.use('/admin/customer',require('./routes/adminCustomerRoute')(adminCustomerCtrl,adminAuthCtrl));

const adminUserRepo:IRepository = new UserRepositoryPG();
const adminUsersCtrl:AdminUserController = new AdminUserController(adminUserRepo)
app.use('/admin/users',require('./routes/adminUsersRoute')(adminUsersCtrl,adminAuthCtrl));


const adminProdRepo:IRepository = new ProductRepositoryPG();
const adminProdCtrl:AdminProductController = new AdminProductController(adminProdRepo)
app.use('/admin/products',require('./routes/adminProductsRoute')(adminProdCtrl,adminAuthCtrl));

// Inicia o servidor
app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});