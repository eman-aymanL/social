import { Router } from "express";
import authServices from "./auth.services";
import { validation } from "../../Middlewares/validation.middleware";
import { signUpSchema } from "./auth.validation";

const router :Router= Router()

router.get('/signup',validation(signUpSchema), authServices.signup)
router.get('/login', authServices.login)

export default router