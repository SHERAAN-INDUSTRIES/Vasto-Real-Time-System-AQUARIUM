import { Controller, Get, Query } from "@nestjs/common";
import { WorkSpaceProvider } from "./workSpace.service.js";

@Controller("workspace")
export class WorkSpaceController{
    constructor(private WorkSpaceService:WorkSpaceProvider){}

    @Get("/messages")
    WorkSpaceMessages(@Query() querry:any){
        const name = querry.name
        return this.WorkSpaceService.SocketConnection(name)
    }

}