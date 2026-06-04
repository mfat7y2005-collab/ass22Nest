import { MongooseModule, Prop, Schema, SchemaFactory, Virtual } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";
import { required } from "node_modules/zod/v4/core/util";
import { ProviderEnum } from "src/common/enum/provider.enums";
import { GenderEnum, RoleEnum } from "src/common/enum/user.enum";
import { IUser } from "src/common/interface";
// import { generateEncryption, generateHash } from "src/common/modules/security";
import { SecurityModule } from "src/common/modules/security/security.module";
import { SecurityService } from "src/common/modules/security/security.service";


export type HUserDocument=HydratedDocument<IUser>; ;

@Schema({
     timestamps:true,
   strict:true,
   strictQuery:true,
   collection:"SOCIAL_APP_Users",
   toObject:{
    virtuals:true
   },
   toJSON:{
    virtuals:true
   }

})

export class User implements IUser {
         @Prop({ type: String, required: true })
        firstName!:string;
        @Prop({ type: String, required: false })
    lastName!:string;
        @Virtual({
        set:function (this:HUserDocument,value:string){
             const [firstName, lastName] = value.split(" ");
           this.set({ firstName, lastName });

        },
        get:function(this:HUserDocument){
              return `${this.firstName} ${this.lastName}`;

        }
    })
   username?:string|undefined;
  


@Prop({ type: Date })
resendConfirmEmail!: Date;
   
    @Prop({ type: String, required: true, unique: true })
    email!:string;
    @Prop({ type: String, required: true })
    password!:string;
    @Prop({ type: String, required: false })
    phone?:string;
    @Prop({ type: String, required: false })
    profileImage?:string;
    @Prop({ type: [String], required: false })
    coverImage?:string[];
    @Prop({ type: Date })
    DOB?: Date ;
    @Prop({ type: Date })
    confirmedAt?: Date; 






     @Prop({ type: Date })
    deletedAt?:Date;
     @Prop({ type: Date })
    restoredAt?:Date;

     @Prop({ type: Date })
    confirmEmail!:Date;

     @Prop({ type: Date })
    changeCredentialsTime?:Date;

    @Prop({type:Number, enum:GenderEnum,default:GenderEnum.MALE})
    gender!:GenderEnum;
    @Prop({ type: Number, enum:ProviderEnum,default:ProviderEnum.SYSTEM })
    provider!:ProviderEnum;

        @Prop({ type: Number, enum:RoleEnum,default:RoleEnum.USER })
         role!:RoleEnum;



    
}



export const UserSchema=SchemaFactory.createForClass(User);
// export const UserModel=MongooseModule.forFeature([{name:User.name, schema:UserSchema}])
  UserSchema.pre('save', function () {
            console.log('Hello from pre save 1');
          });



export const UserModel =   MongooseModule.forFeatureAsync([
      {
        name: User.name,
        imports: [SecurityModule],
        useFactory: (securityService: SecurityService) => {



          UserSchema.pre("save",async function(){
    console.log("pre one ", this);
    // console.log(this.modifiedPaths(),this.isModified("password"))//دي بتقولك اي الحاجات اللي حصلها تغيير 
    //    console.log(this.isDirectModified("extra"))
       console.log(this.directModifiedPaths())//هتجيبلك ال field اللي اتغيرت مباشرة 
    //    this.isDirectSelected()
    // this.isSelected()
    // this.isInit() //مثلا  دي حاجه بخدها من ال database وبرجعها فيها تغيرات 
    // this.isNew()//هل هو  document جديد ولا لا 


       if(this.isModified("password")){
        this.password= await securityService.generateHash ({plaintext:this.password})
       }
    if(this.phone&& this.isModified("phone")){
        this.phone=await securityService.generateEncryption(this.phone)
    }
})



  UserSchema.pre("updateOne",{document:true},function(){
    console.log(this);
    //deleteOne نفس الكلام 
    

})


UserSchema.pre("findOne",function(){
    console.log(this)
    console.log(this.getFilter())
    console.log(this.getQuery())
    const query= this.getQuery()
    if(query.pranoid === false){
         this.setQuery({...query})
    }else{
         this.setQuery({...query ,deletedAt:{$exists:false}})
    }
   


})
            


UserSchema.pre(["updateOne","findOneAndUpdate"],function(){
    const update=this.getUpdate() as HydratedDocument<IUser>;
    if(update.deletedAt){
        this.setUpdate({...update,$unset:{restoredAt:1}})
    }
    if(update.deletedAt){
        this.setUpdate({...update,$unset:{deletedAt:1}})
    }
    console.log(update)
    const query= this.getQuery()
    if(query.pranoid === false){
         this.setQuery({...query})
    }else{
         this.setQuery({deletedAt:{$exists:false},...query })
    }
   


})


UserSchema.pre(["deleteOne","findOneAndDelete"],function(){
   
    const query= this.getQuery()
    if(query.force === true){
         this.setQuery({...query})
    }else{
         this.setQuery({deletedAt:{$exists:false},...query })
    }
   


})

























         
          UserSchema.pre('save', function () {
            console.log('Hello from pre save');
          });
          return UserSchema;
        },
         inject: [SecurityService]
      },
    ]);
  




  



