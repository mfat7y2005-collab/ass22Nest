








// import { PipeTransform, Injectable, ArgumentMetadata, BadRequestException } from '@nestjs/common';
// import { ZodType } from 'zod';

// @Injectable()
// export class CustomValidationPipe implements PipeTransform {
//     constructor(private  schema:ZodType){}
//   transform(value: any, metadata: ArgumentMetadata) {
//     console.log(value, metadata);
  
//      if(value.password !== value.confirmPassword){
//         throw new BadRequestException("Password and Confirm Password do not match 😒");
//      }

//      const{success, error}=this.schema.safeParse(value)
 
//      if(!success){
//         throw new BadRequestException({
//             message:"Validation Failed",
//             cause:{
//                 issues: error.issues.map(issue=>{return{path:issue.path,message:issue.message}})
//             }
//         })
//      }

//     return value;
//   }
// }





import {
  PipeTransform,
  Injectable,
  ArgumentMetadata,
  BadRequestException,
} from '@nestjs/common';
import { ZodType } from 'zod';

@Injectable()
export class CustomValidationPipe implements PipeTransform {
  constructor(
    private schema: ZodType,
    private options?: {
      stopAtFirstError?: boolean;
      whiteList?: boolean;
      forbiddenNonWhitelisted?: boolean;
      skipUndefinedProperties?: boolean;
      skipNullableProperties?: boolean;
    },
  ) {}

  transform(value: any, metadata: ArgumentMetadata) {
    console.log(value, metadata);

    if (value.password !== value.confirmPassword) {
      throw new BadRequestException(
        'Password and Confirm Password do not match 😒',
      );
    }

    const { success, error } = this.schema.safeParse(value);

    if (!success) {
      if (this.options?.stopAtFirstError) {
        const firstIssue = error.issues[0];

        throw new BadRequestException({
          message: 'Validation Failed',
          cause: {
            path: firstIssue.path,
            message: firstIssue.message,
          },
        });
      }

      throw new BadRequestException({
        message: 'Validation Failed',
        cause: {
          issues: error.issues.map((issue) => ({
            path: issue.path,
            message: issue.message,
          })),
        },
      });
    }

    return value;
  }
}
