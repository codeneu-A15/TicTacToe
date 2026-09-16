from fastapi.websockets import WebSocket
from fastapi import (
    WebSocketException,
    Depends
)
from .gameManager import TicTacToe


class ConnectionManager: 

    def __init__(self):
        self.active_connections : dict  = {}

    async def connect(self , websocket : WebSocket ,gameId : str):

        if gameId not in self.active_connections:
            await websocket.accept()
            self.active_connections[gameId] ={
               "sockets" : [websocket],
               "engine" : TicTacToe()
            }

        elif len(self.active_connections[gameId]["sockets"]) >= 2 : 
            await websocket.close(code=1008 ,reason="Room is full")
            return 

        else :
            await websocket.accept()
            self.active_connections[gameId]["sockets"].append(websocket)


        
    async def broadcast(self , message : dict , gameId : str):

        if gameId in self.active_connections:

            for player in self.active_connections[gameId]["sockets"]:
                await player.send_json(message)


    def disconnect(self , websocket : WebSocket , gameId):

        if gameId in self.active_connections:

            socket_list = self.active_connections[gameId]["sockets"]

            if websocket in socket_list:
                socket_list.remove(websocket)

            if len(socket_list) == 0:
                del self.active_connections[gameId]
        

    