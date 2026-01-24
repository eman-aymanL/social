import { Router } from "express";
import userServices  from "./user.services";
import { authentication
 } from "../../Middlewares/authentication.middleware";
 import { TokenTypeEnum } from "../../Utils/security/token";
import { RoleEnum } from "../../DB/models/user.model";
import { cloudFileUpload, filevalidation, StorageEnum } from "../../Utils/multer/cloud.multer";

const router :Router= Router()

router.get('/profile',authentication(TokenTypeEnum.ACCESS,[RoleEnum.USER]),
userServices.getProfile)


router.post('/logout',authentication(TokenTypeEnum.ACCESS,[RoleEnum.USER]),
userServices.logout)


router.post('/profile-image',authentication(TokenTypeEnum.ACCESS,[RoleEnum.USER]),
cloudFileUpload({validation:[...filevalidation.images],storageApproach:StorageEnum.MEMORY}).single("attachements"),
userServices.profileImage)


export default router