import { Request,Response } from "express"
import { UserRepository } from "../../DB/repository/user.repository"
import { userModel } from "../../DB/models/user.model"
import { PostRepository } from "../../DB/repository/post.repository"
import { PostModel } from "../../DB/models/post.model"
import { NotFoundException } from "../../Utils/response/error.response"

class PostServices{
    private _userModel = new UserRepository(userModel)
    private _postModel = new PostRepository(PostModel)

    constructor(){}

    createPost = async (req: Request, res: Response) => {
  if (
    req.body.tags?.length &&
    (await this._userModel.find({ filter: { _id: req.body.tags } }))
      .length !== req.body.tags.length
  ) {
    throw new NotFoundException("Some Mentioned User Does Not Exists");
  }

  let attachments: string[]=[]
  if(req.files?.length{
    attachments= await uploadFiles({
        files:req.files as Express.Multer.File[],
        path: `users/${req.user?._id}/post/`
    })
  })
};


}
export default new PostServices()