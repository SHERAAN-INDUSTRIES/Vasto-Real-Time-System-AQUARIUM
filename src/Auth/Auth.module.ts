import { Module } from "@nestjs/common";
import { Authservice } from "./Auth.service.js";
import { Authcontroler } from "./Auth.controller.js";
import { RedisModule } from "../Redis/Redis.module.js";

@Module({ 
    imports:[RedisModule],
    controllers:[Authcontroler],
    providers:[Authservice]
})
export class Auth{}