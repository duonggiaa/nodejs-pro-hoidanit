import { Request, Response } from "express";
import { getAllUser, getUserById, handleCreateUser, handleDeleteUser, handleUpdateUser } from "services/user.service";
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
    const a = await handleCreateUser(fullName, email, address);

    return res.redirect("/")
}

const deleteUser = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;
    if (!id) {
        return res.status(400).send("Don't id");
    }
    const deleteUser = await handleDeleteUser(id);
    return res.redirect("/");
}

const postUpdateUser = async (req: Request, res: Response) => {

    const { id, fullName, email, address } = req.body;
    const updateUer = await handleUpdateUser(id, fullName, email, address);
    return res.redirect("/");
}

const viewUser = async (req: Request<{ id: string }>, res: Response) => {
    const { id } = req.params;

    const user = await getUserById(id);
    console.log(user);
    return res.render("view-user.ejs", {
        id: id,
        user: user
    })
}

export {
    getHomePage, getCreatePage, portCreatePage, deleteUser, viewUser, postUpdateUser,
};
