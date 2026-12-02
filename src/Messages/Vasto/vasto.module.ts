import { Module } from "@nestjs/common";
import { VastoProvider } from "./vasto.service.js";
import { VastoController } from "./vasto.controller.js";

@Module({
    providers:[VastoProvider],
    controllers:[VastoController]
})
export class Vasto{}