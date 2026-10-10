import { useState } from "react"

const IntitalArray  = () =>  Array(9).fill(null)

export const  TicTacToe = () => {
     
    const [board]  = useState(IntitalArray())


    return{ board }
}