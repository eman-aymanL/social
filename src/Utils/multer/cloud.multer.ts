import multer, { FileFilterCallback } from "multer";
import { Request } from "express";
import os from "node:os";
import { v4 as uuid } from "uuid";
import { BadRequestException } from "../response/error.response";

export enum StorageEnum {
  MEMORY = "MEMORY",
  DISK = "DISK",
}

export const filevalidation = {
  images: ["image/png", "image/jpeg", "image/jpg"],
  pdf: ["application/pdf"],
  doc: [
    "application/msword",
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  ],
};

export const cloudFileUpload = ({
  validation = [],
  storageApproach = StorageEnum.MEMORY,
}: {
  validation?: string[];
  storageApproach?: StorageEnum;
}) => {
  const storage =
    storageApproach === StorageEnum.MEMORY
      ? multer.memoryStorage()
      : multer.diskStorage({
          destination: os.tmpdir(),
          filename: (req: Request, file: Express.Multer.File, cb) => {
            cb(null, `${uuid()}-${file.originalname}`);
          },
        });

  const fileFilter = (
    req: Request,
    file: Express.Multer.File,
    cb: FileFilterCallback
  ) => {
    if (!validation.includes(file.mimetype)) {
      return cb(new BadRequestException("Invalid file type"));
    }
    cb(null, true);
  };

  return multer({
    storage,
    fileFilter,
    limits: {
      fileSize: 5 * 1024 * 1024, // 5MB max
    },
  });
};
