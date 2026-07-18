import { getDatabase } from "../db/database";
import { CreateUserDTO } from "../types/user";


export class UserRepository {

    constructor() {
    }

    async findUserByEmail(email: string) {
       const db = getDatabase();

       try {
        const user = await db.get(
            `SELECT * FROM users WHERE email = ?`,
            [email]
        )

        return user;
       }
       catch (error) {
           console.error("Error finding user by email:", error);
           throw error;
       }
    }

    async createUser(user: CreateUserDTO) {
        const db = getDatabase();
        
        try {
          const result = await db.run(
                `INSERT INTO users ( email, password_hash, password_salt)
                VALUES (?,?,?)`,
                [ user.email, user.password_hash, user.password_salt]
            )

            return {
                id: result.lastID,
                email: user.email,
                password_hash: user.password_hash,
                password_salt: user.password_salt,
            };

        }
        catch (error) {
            console.error("Error creating user:", error);
            throw error;
        }

    }

    async  getAllUsers() {
        const db = getDatabase();

        try {
            const users = await db.all(`SELECT * FROM users`);
            return users;
        }   
        catch (error) {
            console.error("Error retrieving all users:", error);
            throw error;
        }
    }




}