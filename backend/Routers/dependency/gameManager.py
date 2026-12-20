

class TicTacToe:
    
    winning_combination = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],

        [0, 3, 6],
        [1, 4, 7],
        [2, 5, 8],

        [0, 4, 8],
        [2, 4, 6]
    ]


    def __init__(self):
        self.current_turn = "X"
        self.board = [None]*9
        self.winner = None
        self.winning_line = []

    def check_winner(self) -> bool:   

        if self.winner is not None:
            return False

        for x in self.winning_combination: 
            if self.board[x[0]] == self.board[x[1]] and self.board[x[1]] == self.board[x[2]] \
                and self.board[x[0]] is not None:
                self.winning_line = [x[0] , x[1] , x[2]]
                return True

        if None not in self.board:
            self.winner = "Draw"

        return False
        
    
    def make_move(self , index : int , player_mark : str) -> bool:

        if self.winner is not None or self.current_turn != player_mark or \
        self.board[index] is not None:
            
            return False


        self.board[index] = player_mark

        if self.check_winner() :
            self.winner = player_mark
        elif self.winner is None:
            self.current_turn = "X" if self.current_turn == "O" else "O"

        return True

    def get_state(self) -> dict:

        return {
            "board" : self.board,
            "current_turn" : self.current_turn , 
            "winner" : self.winner,
            "winning_line" : self.winning_line
        }

        
