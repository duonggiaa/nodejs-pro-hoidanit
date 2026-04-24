import express, { Express } from "express";
import { getHomePage, getCreatePage, portCreatePage, deleteUser, viewUser, postUpdateUser } from "controllers/user.controller";

const router = express.Router();

const webRoutes = (app: Express) => {
    // Express: khai bao type 
    router.get('/', getHomePage);
    router.get('/create', getCreatePage);
    router.post('/handle-create-user', portCreatePage);
    router.post('/handle-delete-user/:id', deleteUser);
    router.get('/handle-view-user/:id', viewUser);
    router.post('/handle-update-user', postUpdateUser);

    app.use("/", router);
}

export default webRoutes;