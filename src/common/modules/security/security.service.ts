import { Injectable } from "@nestjs/common";
import { ConfigService } from "@nestjs/config";
import { compare, hash } from "bcrypt";
 import crypto from "crypto";



@Injectable()

export class SecurityService {
    constructor(private  readonly configService:ConfigService){}



    generateHash=async({
        plaintext,
        salt=Number(this.configService.get("HASH_SALT_ROUNDS")||10)
     
    }:{
        plaintext:string,
        salt?:number
    }):Promise<string>=>{
        return await hash(plaintext,salt)
    }
    
    
    
   compareHash=async({
        plaintext,
        cipherText,
       
    }:{
        plaintext:string,
        cipherText:string
    
    }):Promise<boolean>=>{
        return await compare(plaintext,cipherText)
    }




    
   
    
    private ENCRYPTION_KEY = crypto
      .createHash("sha256")
      .update("my_super_secret_key")
      .digest();
    
    private IV_LENGTH = 16;
    
    
    
    generateEncryption = async (
      plaintext: string
    ): Promise<string> => {
      const iv =crypto.randomBytes(Number(this.configService.get("ENC_KEY_LENGTH")||32));
    
      const cipher = crypto.createCipheriv(
        "aes-256-cbc",
        this.ENCRYPTION_KEY,
        iv
      );
    
      let encrypted = cipher.update(plaintext, "utf-8", "hex");
      encrypted += cipher.final("hex");
    
      return `${iv.toString("hex")}:${encrypted}`;
    };
    
    
    
    
    generateDecryption = async (
      ciphertext: string
    ): Promise<string> => {
      const [ivHex, encrypted] = ciphertext.split(":");
    
      if (!ivHex || !encrypted) {
        throw new Error("Invalid ciphertext format");
      }
    
      const iv = Buffer.from(ivHex, "hex");
    
      const decipher = crypto.createDecipheriv(
        "aes-256-cbc",
        this.ENCRYPTION_KEY,
        iv
      );
    
      let decrypted = decipher.update(encrypted, "hex", "utf-8");
      decrypted += decipher.final("utf-8");
    
      return decrypted;
    
}
}

