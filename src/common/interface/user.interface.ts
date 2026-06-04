import {  GenderEnum, RoleEnum } from "../enum";
import { Types } from "mongoose";

export interface IUser {
    firstName:string;
    lastName:string;
    username?:string;
  
    email:string;
    password:string;
 
    phone?:string;
    profileImage?:string;
    coverImage?:string[];
    DOB?:Date;
    confirmedAt?:Date;
    gender:GenderEnum;
    role:RoleEnum;
    createdAt?:Date;
    updatedAt?:Date;
    confirmEmail:Date;
    resendConfirmEmail:Date;
    provider:number;
    
     deletedAt?:Date;
     restoredAt?:Date;

  
}