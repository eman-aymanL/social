import { Router } from "express";
import { authentication } from "../../Middlewares/authentication.middleware";
import { TokenTypeEnum } from "../../Utils/security/token";
import { RoleEnum } from "../../DB/models/user.model";
import { validation } from "../../Middlewares/validation.middleware";
import { createPostSchema } from "./post.validation";
import postServices from "./post.services";

const router :Router= Router()

router.post(
    '/',
    authentication(TokenTypeEnum.ACCESS,[RoleEnum.USER]),
    validation(createPostSchema),
    postServices.createPost
)

export default router