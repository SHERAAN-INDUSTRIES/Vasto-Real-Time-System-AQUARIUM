import { Module } from "@nestjs/common";
import { WorkSpaceProvider } from "./workSpace.service.js";
import { WorkSpaceController } from "./workSpace.controller.js";

@Module({
    providers:[WorkSpaceProvider],
    controllers:[WorkSpaceController]
})
export class WorkSpaceModule{}