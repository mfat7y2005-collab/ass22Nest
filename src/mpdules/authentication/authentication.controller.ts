import { BadRequestException, Body, Controller, DefaultValuePipe, HttpCode, HttpException, HttpStatus, Param, ParseIntPipe, Post, Query, Req, UsePipes } from "@nestjs/common";
import { AuthenticationService } from "./authentication.service";
import type { Request } from "express";
import { ConfirmEmailDTO, ForgetPasswordDTO, GoogleAuthDTO, LoginDTO, ResetPasswordDTO, SignUpDTO, SignUpParamDTO, SignUpQueryDTO } from "./dto/authentication.to";
import { CustomValidationPipe } from "src/common/pipe/validation.pipe";
import { confirmEmail, forgetPassword, login, resetPassword, signup } from "./authentication.validation";

  

// @UsePipes(new CustomValidationPipe(signup,{
//             stopAtFirstError:true,
//             whiteList:true,
//             forbiddenNonWhitelisted:true,
//             // skipUndefinedProperties:true,
//             // skipNullableProperties:true,
            
//         }))
@Controller("auth")
  export class AuthenticationController {
    constructor(private readonly authenticationService: AuthenticationService){}

    // optional
    /*
  
     @Post("signup{/*dummy}")
    signUp(){
        return "SignUp Page";
    }

    */
  
    //@Redirect=>علشان انتقل من مكان لمكان 




    @Post("signup")
    async signUp(
        @Body() body:SignUpDTO,


          @Query() query:SignUpQueryDTO,
        


          @Param() param:SignUpParamDTO,
    ){
        console.log(body)
        const user = await this.authenticationService.signUp(body)







        return {message:"SignUp Page",data:{user}};
    }




        @Post("login")
    login(
        @Body(new CustomValidationPipe(login,{
            stopAtFirstError:true,
            whiteList:true,
            forbiddenNonWhitelisted:true,
            // skipUndefinedProperties:true,
            // skipNullableProperties:true,
            


        })) body:LoginDTO
    ){
        console.log(body)







        return {message:"Login Page",body};
    }





    @Post("confirm-email")
    confirmEmail(
    @Body(new CustomValidationPipe(confirmEmail))
    body: ConfirmEmailDTO
){
    console.log(body);

    return {
        message:"Confirm Email Page",body};
}




   @Post("forget-password")
    forgetPassword(
    @Body(new CustomValidationPipe(forgetPassword))
    body: ForgetPasswordDTO
  ){
    console.log(body);

    return { message:"Forget Password Page", body};
}





  @Post("reset-password")
  resetPassword(
    @Body(new CustomValidationPipe(resetPassword))
    body: ResetPasswordDTO
  ){
    console.log(body);

    return {message:"Reset Password Page",body};
}



//     @Post("google-signup")
// googleSignup(
//     @Body(new CustomValidationPipe(googleAuthAccessToken))
//     body: GoogleAuthDTO
// ){
//     console.log(body);

//     return { message:"Google Signup Page",body};
// }


// @Post("google-login")
// googleLogin(
//     @Body(new CustomValidationPipe(googleAuthAccessToken))
//     body: GoogleAuthDTO
// ){
//     console.log(body);

//     return { message:"Google Login Page", body};
// }








    // @Post("signup") 
    // signUp(
    //     @Body("age",
    //         new DefaultValuePipe(true),
    //         new ParseIntPipe({
    //         // errorHttpStatusCode:HttpStatus.BAD_REQUEST,
    //         exceptionFactory:(error)=>{
    //             // return new HttpException("Bad Request",400)
    //             // throw new BadRequestException({
    //             //     message:"Bad Request",
    //             //     cause:{
    //             //        extra:"dangerous 😈 "
                       
    //             //     }
    //             // })
    //         },
    //         // optional:true
    //     })) age:number,
    //     @Body(
    //        new CustomValidationPipe(signup)
    //     ) body:SignUpDTO,
    //     // @Query() query:any,
    //     // @Param() param:any,
    // ){

    //     console.log(body)

    //     // console.log({age})

    //     // const user = this.authenticationService.sinup(body)

    //     // body.confirmPassword="12345678";

    //     // console.log({body,query,param});
      
        
      
        
       
    //     return {message:"SignUp Page",body};
    // }


//   @HttpCode(HttpStatus.OK)
//      @Post("login")
//     login(){
//         return "Login Page";
//     }
  }