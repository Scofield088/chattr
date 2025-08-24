import {WebSocketServer,WebSocket} from "ws"
const wss=new WebSocketServer({port:8080})

interface User{
    socket:WebSocket
    room:string
    name:string
}

let allsockets:User[]=[]

wss.on("connection",function(socket){
    socket.on("message",(message)=>{
        const parsedMessage=JSON.parse(message as unknown as string)
        if(parsedMessage.type==="join"){
            console.log("user joined room "+parsedMessage.payload.room)
            allsockets.push({
                socket,
                room:parsedMessage.payload.roomId,
                name:parsedMessage.payload.name
            })
        }
        if(parsedMessage.type==="chat"){
            let currentUserRoom=null
            for(let i=0;i<allsockets.length;i++){
                if(allsockets[i]?.socket==socket){
                    currentUserRoom=allsockets[i]?.room
                }
            }
            for(let i=0;i<allsockets.length;i++){
                if(allsockets[i]?.room===currentUserRoom){
                    allsockets[i]?.socket.send(parsedMessage.payload.message)
                }
            }
        }
    })
    socket.on("disconnect",()=>{
        allsockets=allsockets.filter(x=>x.socket!==socket)
    })
})