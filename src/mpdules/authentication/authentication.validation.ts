
import {z} from 'zod';

export const generalValidationFileds={
  
      email:z.email({error: "Please provide a valid email"}),
        password:z.string({error: "Password must be at least 6 characters long"}).
        regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/, 
            {message: "Password must be at least 6 characters long and contain both letters and numbers"}),
     username:z.string({error: "Username must be between 2 and 20 characters"}).min(2,{error: "Username must be at least 2 characters long"}).max(20).optional(),
     otp:z.string({error:"otp is requrid"}).regex(/^=\d{6}$/),
    phone:z.string({error: "Please provide a valid phone number"}).regex(/^(010|011|012|015)[0-9]{8}$/, {message: "Please provide a valid phone number"}),
        confirmPassword:z.string({error: "Confirm Password must be at least 6 characters long"}),
      file: function (mimetype: string[]) {
    return z.strictObject({
      fieldname: z.string(),
      originalname: z.string(),
      encoding: z.string(),
      mimetype:z.enum(mimetype),
      buffer: z.any().optional(),
      path: z.string().optional(),
      size: z.number(),
      firstName: z.string().optional(),
      lastName: z.string().optional(),


    }).superRefine((args, ctx) => {
      if (!args.path && !args.buffer) {
        ctx.addIssue({ code: "custom", message: "buffer is required", path: ["buufer"] })
      }
    })
  }  
}


export const signup=z.object({
    username:generalValidationFileds.username,
    email:generalValidationFileds.email,
    password:generalValidationFileds.password,
    confirmPassword:generalValidationFileds.confirmPassword
}).superRefine((data, ctx) => {
        if(data.password !== data.confirmPassword){
            ctx.addIssue({
                code: "custom",
                message: "Passwords don't match",
                path: ["confirmPassword"]
            });
        }
        if(data.email.includes("test")){
            ctx.addIssue({
                code: "custom",
                message: "Email should not contain 'test'",
                path: ["email"]
            });
        }

        console.log({data, ctx});
    })




    export const login = z.object({
    email: generalValidationFileds.email,
    password: generalValidationFileds.password
}).superRefine((data, ctx) => {

    if(data.email.includes("test")){
        ctx.addIssue({
            code: "custom",
            message: "Email should not contain 'test'",
            path: ["email"]
        });
    }

    console.log({data, ctx});
});



export const confirmEmail = z.object({
    email: generalValidationFileds.email,
    otp: generalValidationFileds.otp,
}).superRefine((data, ctx) => {

    if (data.email.includes("test")) {
        ctx.addIssue({
            code: "custom",
            message: "Email should not contain 'test'",
            path: ["email"],
        });
    }

    console.log({ data, ctx });
});





export const forgetPassword = z.object({
    email: generalValidationFileds.email,
}).superRefine((data, ctx) => {

    if (data.email.includes("test")) {
        ctx.addIssue({
            code: "custom",
            message: "Email should not contain 'test'",
            path: ["email"],
        });
    }

    console.log({ data, ctx });
});





export const resetPassword = z.object({
    email: generalValidationFileds.email,
    otp: generalValidationFileds.otp,
    password: generalValidationFileds.password,
    confirmPassword: generalValidationFileds.confirmPassword,
}).superRefine((data, ctx) => {

    if (data.password !== data.confirmPassword) {
        ctx.addIssue({
            code: "custom",
            message: "Passwords don't match",
            path: ["confirmPassword"],
        });
    }

    if (data.email.includes("test")) {
        ctx.addIssue({
            code: "custom",
            message: "Email should not contain 'test'",
            path: ["email"],
        });
    }

    console.log({ data, ctx });
});







// export const googleAuthId = z.object({
//     idToken: z.string({
//         error: "Google token is required",
//     }),
// });



// export const googleAuthAccessToken = z.object({
//     accessToken: z.string({
//         error: "Google access token is required",
//     }),
// });