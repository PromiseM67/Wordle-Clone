  import Cell from './Cell'
  function Row({guess}){
    return (
      <div className="row">
        {guess.userInput.map((letter,index)=>(
          <Cell
          key={index}
          letter={letter}
          color={guess.colors[index]}
          />
        ))}

      </div>
    );
  }

  export default Row