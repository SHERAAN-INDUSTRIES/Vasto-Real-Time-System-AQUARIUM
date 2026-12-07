import { Injectable, Inject } from "@nestjs/common";
import { RedisProvider } from "../Redis/Redis.service.js";
import * as bcrypt from "bcrypt";

type user = {
    userName:string,
    password:string
}

@Injectable({})
export class Authservice{
    constructor(@Inject(RedisProvider) private redis:RedisProvider ){}
    private readonly salts = 10
    
    async SignUp(data:user):Promise<string>{
        let userJsonData:any = data

        const key:string = data.userName
        const value:string = data.password

        const hash = await bcrypt.hash(value,this.salts)

        userJsonData.password = hash

        const userData:string = JSON.stringify(userJsonData)
        const user:any = await this.redis.SetString(key,userData)
        
        return "ok"
    }
    async User(userName:string, password:string):Promise<boolean>{
        const getUser = await this.redis.GetString(userName)
        const user:any = JSON.parse(getUser)

        const isMatch:boolean = await bcrypt.compare(password,user.password)

        return isMatch 
    }
}