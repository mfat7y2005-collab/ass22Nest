import { Injectable } from "@nestjs/common";





@Injectable()


export class UserService {
    constructor(){

    }


    profile(){
        return {id:"30",username:"Mohamed Fathy",age:21}
    }
}