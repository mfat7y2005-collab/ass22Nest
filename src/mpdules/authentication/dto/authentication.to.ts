
import { BadRequestException } from '@nestjs/common';
import { Transform } from 'class-transformer';
import { Allow,IsBoolean,IsBooleanString,IsEmail,IsNotEmpty,IsStrongPassword,Length,MaxLength,MinLength, registerDecorator, Validate, ValidateIf, ValidationOptions,} from 'class-validator';


import { IsMatch } from 'src/common/decorator/match.decorator';











export class EmailDTO {
  @IsEmail()
  email!: string;
}

export class LoginDTO extends EmailDTO {
  @IsStrongPassword({minNumbers: 3,minLowercase: 1,minUppercase: 1,minSymbols: 1,})
  password!: string;
}

export class SignUpDTO extends LoginDTO {
  @MaxLength(25)
  @MinLength(2)
  @IsNotEmpty()
  username!: string;

  @ValidateIf((data:any)=>{
    // console.log({data})
    // // if(data.password != data.confirmPassword){
    // //     new BadRequestException("Password and Confirm Password do not match 😒");
    // // }
    return Boolean(data.password);

  })

  @IsMatch(['password'])
  confirmPassword!: string;
}


export class SignUpQueryDTO  {
      @Transform(({value})=> {
        if(value === "true" ) value = Boolean(true);
        if(value === "false") value = Boolean(false);
        console.log({value})
        return value;
})
       @IsBoolean()
    flag!:boolean;
}



export class SignUpParamDTO  {
 
       @IsBooleanString()
    lol!:boolean;
}






export class OtpDTO extends EmailDTO {
  @Length(6, 6)
  otp!: string;
}

export class ConfirmEmailDTO extends OtpDTO {}

export class ForgetPasswordDTO extends EmailDTO {}

export class ResetPasswordDTO extends LoginDTO {
  @Length(6, 6)
  otp!: string;

  @Allow()
  confirmPassword!: string;
}

export class GoogleAuthDTO {
  @IsNotEmpty()
  token!: string;
}