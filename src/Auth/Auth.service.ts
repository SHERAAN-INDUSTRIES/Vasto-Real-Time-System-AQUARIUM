import { Injectable, Inject } from "@nestjs/common";
import { RedisProvider } from "../Redis/Redis.service.js";

@Injectable({})
export class Authservice{
    constructor(@Inject(RedisProvider) private redis:RedisProvider ){}
    
    SignUp():any{
        const data = this.redis.SetString("name","Grace")
        return data
    }
    User(){
        return {"user":"me"}
    }
}