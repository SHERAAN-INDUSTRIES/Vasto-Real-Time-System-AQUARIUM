import { OnGatewayConnection, OnGatewayDisconnect, SubscribeMessage, WebSocketGateway, WebSocketServer } from "@nestjs/websockets";
import { Socket } from "socket.io";

@WebSocketGateway(3100,{cors:{origin:"*"}})
export class GroupChatGateway implements OnGatewayConnection, OnGatewayDisconnect{

    @WebSocketServer() server:Socket

    handleConnection(client: Socket, ...args: any[]) {
        this.server.broadcast.emit("user-joined",{
            message:`${client} Has joined`
        })
    }

    handleDisconnect(client: Socket, reason?: string) {
        this.server.broadcast.emit("user-joined",{
            message:`${client} Has disconect`
        })
    }

    @SubscribeMessage("message")
    HundleConnection(client:Socket, message:any){
        console.log(message)
    }

    // Joining a room
    @SubscribeMessage('joinRoom')
    handleJoinRoom( client: Socket, roomName: string,
    ) {
        client.join(roomName);
        client.emit('joinedRoom', `You joined ${roomName}`);
        
        // Notify others in the room (excluding the sender)
        client.to(roomName).emit('userJoined', `User ${client.id} joined the room`);
    }

    // Leaving a room
    @SubscribeMessage('leaveRoom')
    handleLeaveRoom( client: Socket, roomName: string,
    ) {
        client.leave(roomName);
        client.emit('leftRoom', `You left ${roomName}`);
    }

    // Sending a message to a specific room
    @SubscribeMessage('sendMessage')
    handleMessage(client: Socket,  payload: { room: string; message: string },
    ) {
        // Broadcasts to EVERYONE in the room (including the sender)
        this.server.to(payload.room).emit('newMessage', {
        sender: client.id,
        message: payload.message,
        });
    }
}