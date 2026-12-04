import { Injectable } from "@nestjs/common";

@Injectable({})
export class Authservice{
    Login(){
        
    }
    SignUp(){

    }
    User(){
        return {"user":"me"}
    }
}