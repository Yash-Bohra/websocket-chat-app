 import {WebSocketServer,WebSocket} from 'ws';

//message broadcaster using websockets

//  let allSockets = [];
//  const wss = new WebSocketServer({port:8080})

//  wss.on("connection",(Socket)=>{
//     console.log("1")
//     allSockets.push(Socket);
//     Socket.on("message",(message)=>{
//         for(let i=0;i<allSockets.length;i++){
//             const tempSocket = allSockets[i];
//             tempSocket.send(message.toString()+"message from server");
//         }
//     })

//     Socket.on("disconnect",()=>{
//         //removing all entries from socket array when disconnect happens
//         allSockets = allSockets.filter(x => x != Socket)
//     })
//  })


//room based chat application

/**
 *  user message
 * message{
 * type:"chat" or "join",
 * payload:{
 *  roomId:"hfeaun",
 *  message:"user message xyz"}
 *  }
 * 
 */

const wss = new WebSocketServer({port:8080})
interface User {
    socket:WebSocket;
    roomId:String;
}

let allSockets: User[] = []
wss.on("connection", (socket)=>{
    //@ts-ignore
    const parsedUserMessage = JSON.parse(message);
    wss.on("message",(message)=>{
        if(parsedUserMessage.type == "join"){
            allSockets.push({
                socket:socket,
                roomId:parsedUserMessage.payload.roomId
            })
        }
        if(parsedUserMessage.type === "chat"){
            let currentUserRoom = null;
            for(let i=0; i<allSockets.length; i++){
                if(allSockets[i].socket == socket){
                    currentUserRoom = allSockets[i].roomId;
                }
            }
            for(let i=0; i<allSockets.length; i++){
                if(allSockets[i].roomId == currentUserRoom)
                {
                    allSockets[i].socket.send(parsedUserMessage.payload.message)
                }
            }
        }
    })
})