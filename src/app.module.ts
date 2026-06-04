import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthenticationController } from './mpdules/authentication/authentication.controller';
import { AuthenticationService } from './mpdules/authentication/authentication.service';
import { AuthenticationModule } from './mpdules/authentication/authentication.module';
import { UserModule } from './mpdules/user/user.module';

import { ConfigModule } from '@nestjs/config';
import { ProductModule } from './mpdules/product/product.module';
import { BrandModule } from './mpdules/brand/brand.module';
import { OrderModule } from './mpdules/order/order.module';
import { MongooseModule } from '@nestjs/mongoose';
import { Connection } from 'mongoose';


@Module({
  imports: [
    ConfigModule.forRoot({
      envFilePath:[`.env.development`,`.env.production`],
      isGlobal:true

    }),
     MongooseModule.forRoot(process.env.DB_URL as string,{
      serverSelectionTimeoutMS: 30000,
       onConnectionCreate: (connection: Connection) => {
    connection.on('connected', () => console.log('DB is connected 😊'));
    connection.on('open', () => console.log('DB is open'));
    connection.on('disconnected', () => console.log('DB is disconnected'));
    connection.on('reconnected', () => console.log('DB is reconnected'));
    connection.on('disconnecting', () => console.log('DB is disconnecting'));

    return connection;
  },
     }),
    AuthenticationModule,
    UserModule,
    ProductModule,
    BrandModule,
    OrderModule
    
    
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
