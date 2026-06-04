import { User } from "src/model";
import { BaseRepository } from "./base.repository";
import { IUser } from "../interface";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Injectable } from "@nestjs/common";


@Injectable()
export class UserRepository extends BaseRepository<IUser> {

    constructor(@InjectModel(User.name) protected readonly model: Model<IUser>){ {
        super(model);
    }

}

}
