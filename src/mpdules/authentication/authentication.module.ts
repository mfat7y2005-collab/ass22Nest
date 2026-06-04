import { Module } from "@nestjs/common";
import { AuthenticationController } from "./authentication.controller";
import { AuthenticationService } from "./authentication.service";
import { UserModel } from "src/model/user.model";
import { UserRepository } from "src/common/repository/user.repository";
import { AuthGuard } from "./guard/authentication.guard";




@Module({
    imports: [UserModel],
    exports: [AuthGuard],
    controllers: [AuthenticationController],
    providers: [AuthenticationService,UserRepository,AuthGuard],
})
export class AuthenticationModule {


}