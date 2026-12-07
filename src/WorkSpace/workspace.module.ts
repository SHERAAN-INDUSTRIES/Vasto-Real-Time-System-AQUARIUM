import { Module } from "@nestjs/common";
import { GroupsChat } from "./GroupsChat/groupsChat.module.js";

@Module({
    imports:[GroupsChat]
})
export class WorkSpace{}