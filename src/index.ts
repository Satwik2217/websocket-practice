import { WebSocketServer } from "ws";

const wss = new WebSocketServer({port:8080});


wss.on("connection",function(socket){
    console.log("User has connected!");
    socket.send("hi there");

    socket.on("message", (mes) => {
        console.log(mes.toString());
    })
    setInterval(function(){
        socket.send("Response from websocket server")
    },1000);
});
