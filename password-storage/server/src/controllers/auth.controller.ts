import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";


export class AuthController {
    private authService: AuthService;

    constructor() {
        this.authService = new AuthService();
    }

    signUp = async (req: Request, res: Response) => {
        try {
            const { email, password } = req.body;

            const result = await this.authService.signUp({
                email,
                password,
            });

            return res.status(201).json(result);
        } catch (error) {
            return res.status(400).json({
                message:
                    error instanceof Error
                        ? error.message
                        : "Something went wrong",
            });
        }
    };

    getUsers = async (_req: Request, res: Response) => {
    const users = await this.authService.getUsers();

    res.json(users);
};
}