import { HydratedDocument, model, models, Schema, Types } from "mongoose";
import { BadRequestException } from "../../Utils/response/error.response";
import { generateHash } from "../../Utils/security/hash";
import { emailEvent } from "../../Utils/events/email.events";

export enum GenderEnum {
  MALE = "MALE",
  FEMALE = "FEMALE",
}

export enum RoleEnum {
  USER = "USER",
  ADMIN = "ADMIN",
}

export interface IUser {
  _id: Types.ObjectId;
  firstName: string;
  lastName: string;
  username?: string;
  slug: string;

  email: string;
  confirmEmailOTP?: string;
  confirmedAt?: Date;
  changeCredentialsTime?: Date;

  password: string;
  resetPasswordOTP?: string;

  phone?: string;
  address?: string;
  gender: GenderEnum;
  role: RoleEnum;

  createdAt: Date;
  updatedAt?: Date;
}

export type IUserDocument = HydratedDocument<IUser> & { wasNew?: boolean };

export const userSchema = new Schema<IUser>(
  {
    firstName: { type: String, required: true, minlength: 2, maxlength: 25, trim: true },
    lastName: { type: String, required: true, minlength: 2, maxlength: 25, trim: true },
    slug: { type: String, required: true, minlength: 2, maxlength: 51, lowercase: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    confirmEmailOTP: String,
    confirmedAt: Date,
    changeCredentialsTime: Date,
    password: { type: String, required: true },
    resetPasswordOTP: String,
    phone: String,
    address: String,
    gender: {
      type: String,
      enum: Object.values(GenderEnum),
      default: GenderEnum.MALE,
    },
    role: {
      type: String,
      enum: Object.values(RoleEnum), 
      default: RoleEnum.USER,
    },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

userSchema.virtual("username")
  .set(function (this: IUserDocument, value: string) {
    const parts = value.trim().split(/\s+/);
    const firstName = parts[0];
    const lastName = parts.slice(1).join(" ") || "User";

    this.set({
      firstName,
      lastName,
      slug: value.toLowerCase().replace(/\s+/g, "-"),
    });
  })
  .get(function (this: IUserDocument) {
    return `${this.firstName} ${this.lastName}`;
  });

// userSchema.pre<IUser>("validate", function () {
//   if (!this.slug || !this.slug.includes("-")) {
//     throw new BadRequestException("Slug must contain at least one dash (-)");
//   }
// });

// userSchema.pre("save", async function (this: IUserDocument & {wasNew:boolean},next) {
//   this.wasNew = this.isNew;

//   if (this.isModified("password")) {
//     this.password = await generateHash(this.password);
//   }
// });

//update
// userSchema.pre("updateOne", { document: false, query: true }, async function () {
//   const update = this.getUpdate();
//   console.log("Update data:", update);
// });



// userSchema.post("save", function (doc: IUserDocument) {
//   if (doc.wasNew) {
//     emailEvent.emit("confirmEmail", { to: doc.email });
//   }
// });


// PRE SAVE
userSchema.pre('save', async function(this: IUserDocument & {wasNew: boolean; confirmEmailPlainOTP?: string}) {
  const that = this; 

  that.wasNew = that.isNew;

  if (that.isModified("password")) {
    that.password = await generateHash(that.password);
  }

  if (that.isModified("confirmEmailOTP") && that.confirmEmailOTP) {
    that.confirmEmailOTP = await generateHash(that.confirmEmailOTP);
    that.confirmEmailPlainOTP = that.confirmEmailOTP;
  }
});

// POST SAVE
userSchema.post("save", async function(doc: IUserDocument & {wasNew?: boolean; confirmEmailPlainOTP?: string}) {
  const that = doc;

  if (that.wasNew && that.confirmEmailPlainOTP) {
    emailEvent.emit('confirmEmail', {
      to: that.email,
      username: `${that.firstName} ${that.lastName}`,
      otp: that.confirmEmailPlainOTP,
    });
  }
});



export const userModel = models.User || model<IUser>("User", userSchema);
