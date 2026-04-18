import express, { Express } from "express";
import { getHomePage, getCreatePage, portCreatePage } from "../controllers/user.controller";

const router = express.Router();

const webRoutes = (app: Express) => {
    // Express: khai bao type 
    router.get('/', getHomePage);
    router.get('/create', getCreatePage);
    router.post('/handle-create-user', portCreatePage);
    app.use("/", router);
}

export default webRoutes;