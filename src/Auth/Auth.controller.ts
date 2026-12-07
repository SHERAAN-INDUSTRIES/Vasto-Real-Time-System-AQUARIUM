import { Body, Controller, Get, HttpCode, Post, Query } from "@nestjs/common";
import { Authservice } from "./Auth.service.js";

type user = {
    userName:string,
    password:string
}

@Controller("auth")
export class Authcontroler{
    constructor(private authservice:Authservice){}

    @Get("/user")
    @HttpCode(200)
    async asGetUser(@Query("username") username:string, @Query("password") password:string):Promise<any>{
        const user:any = await this.authservice.User(username, password)
        if (user === true) { 
            return user 
        } else { 
            return "Not Valid Password or Username" 
        }
        
    }

    @Post("/user")
    @HttpCode(200)
    async PoastUser(@Body() data:user):Promise<any>{

        if(data.userName == "" || data.password == "") return {"Responce":"One of the fields apear to be an empty string. Data not uploaded"}
        if(data.userName == "" && data.password == "") return {"Responce":"Both fields apear to be an empty string. Data not uploaded"}

        const user:any = await this.authservice.SignUp(data)

        return {
            "Responce":user,
            "Message":"User Data Uploaded"
        }
    }
}