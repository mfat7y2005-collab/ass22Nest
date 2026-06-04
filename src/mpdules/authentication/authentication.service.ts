import { Injectable } from "@nestjs/common";
import { SignUpDTO } from "./dto/authentication.to";
import { IUser } from "src/common/interface/user.interface";
import { UserRepository } from "src/common/repository/user.repository";


@Injectable()
export class AuthenticationService {
   
    constructor(private readonly userRepository: UserRepository){}

       


    async signUp(data:SignUpDTO):Promise<IUser>{
        const checkUserExist = await this.userRepository.findOne({filter:{email:data.email}})  ;
        if(checkUserExist){
            throw new Error("User already exists");
        }
        const [user] = await this.userRepository.create({ data: [data] })
        return user;
    }


}