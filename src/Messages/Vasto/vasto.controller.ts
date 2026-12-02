import { Controller, Get } from "@nestjs/common";
import { VastoProvider } from "./vasto.service.js";

@Controller()
export class VastoController{
    constructor(private VastoService:VastoProvider){}

    @Get()
    VastoMasseges(){
        
    }
}