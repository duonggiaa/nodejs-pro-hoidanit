import { prisma } from "config/client";
import { getConnection } from "config/database";


const handleCreateUser = async (
    fullName: string,
    email: string,
    address: string) => {

    // insert into database

    const newUser = await prisma.user.create({
        data: {
            name: fullName,
            email: email,
            address: address
        }
    })
    return newUser;
}

const getAllUser = async () => {
    const users = await prisma.user.findMany();
    return users;
}

const getUserById = async (id: string) => {
    const user = prisma.user.findUnique({
        where: { id: Number(id) }
    });
    return user;
}

const handleDeleteUser = async (id: string) => {
    const user = prisma.user.delete({
        where: { id: Number(id) }
    });
    return user;
}

const handleUpdateUser = async (id: string, fullName: string, email: string, address: string) => {
    const updateUser = await prisma.user.update({
        where: { id: +id },
        data: {
            name: fullName,
            email: email,
            address: address
        }
    });
    return updateUser;
}

export { handleCreateUser, getAllUser, handleDeleteUser, getUserById, handleUpdateUser }