import Row from './Row'
 
 function Board({guesses}){
    return (
      <div className="board">
        {guesses.map((guess,index)=>(
          <Row
           key={index}
           guess={guess}
          />
        ))}
      </div>
    )
  }

export default Board