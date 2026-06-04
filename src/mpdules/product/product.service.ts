import { Injectable } from '@nestjs/common';

@Injectable()
export class ProductService {

    constructor(){}

    list(){
        return [{id:"1",name:"Iphone 14 Pro Max",price:20000},];
    }
}
