import argon2 from "argon2";
import { UserRepository } from "../repository/UserRepository";

export class AuthService {
    private userRepository: UserRepository;

    constructor() {
        this.userRepository = new UserRepository();
    }

    async signUp({
        email,
        password,
    }: {
        email: string;
        password: string;
    }) {
     
        const existingUser = await this.userRepository.findUserByEmail(email);

        if (existingUser) {
            throw new Error("User already exists");
        }

      
        const passwordHash = await argon2.hash(password);

      
        const [, , , , salt] = passwordHash.split("$");

     
        const user = await this.userRepository.createUser({
            email,
            password_hash: passwordHash,
            password_salt: salt || "",
        });

       
        return {
            timeline: [
                {
                    title: "Received Password",
                    description: "The backend receives the plaintext password over HTTPS.",
                    value: password,
                },
                {
                    title: "Generated Salt",
                    description:
                        "Argon2 generated a unique random salt for this password.",
                    value: salt,
                },
                {
                    title: "Generated Hash",
                    description:
                        "The password and salt were combined into a secure Argon2 hash.",
                    value: passwordHash,
                },
                {
                    title: "Stored User",
                    description:
                        "Only the hash and salt are stored in the database.",
                    value: "User stored in database: " + JSON.stringify(user),
                },
            ],
            user,
        };
    }

    async getUsers() {
    return this.userRepository.getAllUsers();
}
}