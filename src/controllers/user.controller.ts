import { Request, Response } from "express";
import { getAllUser, handleCreateUser } from "../services/user.service";
import { name } from "ejs";

const getHomePage = async (req: Request, res: Response) => {
    //get user
    const users = await getAllUser();

    return res.render("home.ejs", {
        users: users
    });
}

const getCreatePage = (req: Request, res: Response) => {

    return res.render("create-user")
}

const portCreatePage = async (req: Request, res: Response) => {
    const { fullName, email, address } = req.body;

    //handle create user
    await handleCreateUser(fullName, email, address);

    return res.redirect("/")
}
export {
    getHomePage, getCreatePage, portCreatePage
};
