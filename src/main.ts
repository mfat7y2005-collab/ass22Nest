import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { PORT } from './config';
import { signup } from './mpdules/authentication/authentication.validation';
import { CustomValidationPipe } from './common/pipe/validation.pipe';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new CustomValidationPipe(signup,{
            stopAtFirstError:true,
            whiteList:true,
            forbiddenNonWhitelisted:true,
            // skipUndefinedProperties:true,
            // skipNullableProperties:true,
 }));  
  await app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT} ✈️ `);
  });
}
bootstrap();
 