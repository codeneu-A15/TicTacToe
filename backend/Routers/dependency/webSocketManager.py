from fastapi.websockets import WebSocket , WebSocketDisconnect
from .gameManager import TicTacToe
import logging

logger = logging.getLogger(__name__)

class ConnectionManager: 

    def __init__(self):
        self.active_connections : dict  = {}

    async def connect(self ,user_id : int , websocket : WebSocket ,gameId : str)->bool:

        if gameId not in self.active_connections:
            await websocket.accept()
            self.active_connections[gameId] ={
               "sockets" : {user_id : websocket},
               "engine" : TicTacToe()
            } 
            return True

        elif len(self.active_connections[gameId]["sockets"]) >= 2 : 
            await websocket.close(code=1008 ,reason="Room is full")
            return False
         
        elif len(self.active_connections[gameId]["sockets"]) == 1 \
                        and user_id in self.active_connections[gameId]["sockets"]:
            await websocket.close(code=1008 ,reason="Can't join again")
            return False

        else :
            await websocket.accept()
            self.active_connections[gameId]["sockets"][user_id] = websocket 
            return True


        
    async def broadcast(self , message : dict , gameId : str):

        if gameId in self.active_connections:

            for player in list(self.active_connections[gameId]["sockets"].values()):
                try:
                   await player.send_json(message)
                except WebSocketDisconnect:
                   logger.error("Websocket disconnect")
                except RuntimeError :
                   logger.error("Runntime error")
                   



    def disconnect(self ,user_id : int ,  gameId):

        if gameId in self.active_connections:

            players = self.active_connections[gameId]["sockets"]

            players.pop(user_id , None)

                    
            if len(players) == 0:
                del self.active_connections[gameId]
        
