import { Controller, Get } from "@nestjs/common";
import { Authservice } from "./Auth.service.js";

@Controller("auth")
export class Authcontroler{
    constructor(private authservice:Authservice){}

    @Get("/user")
    User():any{
        const user:any = this.authservice.SignUp()
        return user
    }
}