import { Module } from "@nestjs/common";
import { WorkSpaceModule } from "./WorkSpace/workSpace.module.js";

@Module({
    imports:[WorkSpaceModule]
})
export class Messages{}