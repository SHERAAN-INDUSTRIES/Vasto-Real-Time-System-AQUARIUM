import { Controller, Get } from "@nestjs/common";
import { Authservice } from "./Auth.service.js";

@Controller("auth")
export class Authcontroler{
    constructor(private authservice:Authservice){}

    @Get("/user")
    User(){
        const user:any = this.authservice.Login()
        return user
    }
}