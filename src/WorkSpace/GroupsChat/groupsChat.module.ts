import { Module } from "@nestjs/common";
import { GroupChatGateway } from "./groupChat.gateway.js";

@Module({
    providers:[GroupChatGateway]
})
export class GroupsChat{}