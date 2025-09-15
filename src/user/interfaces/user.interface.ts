import { Role } from "src/models/user.model";

export interface User {
    id?: string,
    name: string,
    email: string,
    password: string,
    mobileNo: number,
    role: Role
}