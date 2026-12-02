import { Module } from "@nestjs/common";
import { Authservice } from "./Auth.service.js";
import { Authcontroler } from "./Auth.controller.js";

@Module({ 
    controllers:[Authcontroler],
    providers:[Authservice]
})
export class Auth{}