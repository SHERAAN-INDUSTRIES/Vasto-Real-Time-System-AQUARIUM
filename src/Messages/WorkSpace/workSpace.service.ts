import { Injectable } from "@nestjs/common";

@Injectable()
export class WorkSpaceProvider{
    SocketConnection(querry:any){
        return {"socket":querry}
    }
}