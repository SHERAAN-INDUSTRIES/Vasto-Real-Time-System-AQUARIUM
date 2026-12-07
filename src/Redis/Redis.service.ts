import { Injectable } from "@nestjs/common";
import { createClient } from "redis";
import process from "process";

@Injectable()
export class RedisProvider{
    async RedisConnection(connection:string){
        const client = createClient(
            {
                url:process.env.REDIS_URL || "redis://localhost:6379"
            }
        )

        client.on("error",(error:any)=>{
            console.error("ERROR OCURED ON THE CONNECTION FUNCTION")
            console.log("THIS IS THE ERROR" ,error)
            return error
        })

        if(connection==="connect") await client.connect() 
            
        if(connection==="disconnect") await client.quit()

        return client
        
    }
    async SetString(key:string, value:string):Promise<string>{
        const client = await this.RedisConnection("connect")

        client.on("error",async()=>await this.RedisConnection("disconnect"))

        const data:any = await client.set(key,value)
        
        return data
    }
    async GetString(key:string):Promise<string>{
        const client = await this.RedisConnection("connect")

        client.on("error",async()=>await this.RedisConnection("disconnect"))

        const data:any = await client.get(key)
        
        return data
    }
    async SetNumber(key:string, value:number):Promise<string>{
        const client = await this.RedisConnection("connect")

        client.on("error",async()=>await this.RedisConnection("disconnect"))

        const data:any = await client.set(key,value)
        
        return data
    }
    async GetNumber(key:string):Promise<string>{
        const client = await this.RedisConnection("connect")

        client.on("error",async()=>await this.RedisConnection("disconnect"))

        const data:any = await client.get(key)
        
        return data
    }
}