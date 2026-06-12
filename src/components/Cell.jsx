  function Cell({letter,color}){
    return (
      <div className={`cell ${color}`}>
        {letter}
      </div>
    )
  }

export default Cell