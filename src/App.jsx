import { useState,useEffect } from "react"
import Board from "./components/Board";
import './App.css'

// I should include an API that randomly pulls 5 letter words so its not this fixed word
function App(){
  const secretWord = "GLIDE".toUpperCase().split('');
  const [userInput,setuserInput] = useState(''); // user input becomes and array where each index is a letter of our guess
  const [guesses, setGuesses] = useState([]) // stores the guesses of the user in an array of sets that stores letter and color, could possibly be generated using our check function
  const [gameWon, setGameWon]= useState(false)
  








  function saveInput(event){
    setuserInput(event.target.value.toUpperCase())
    console.log(userInput) // when using userInput, it grabs the old value which messes with the iteration, i need to somehow find a way to fix the iteration
    // got the base logic down,
  
  }

  useEffect(()=>{
    console.log(guesses);
    console.log(guesses.length)
    if (gameWon){
      console.log('you won the game')
    }
  },[guesses,gameWon]) // use effect gives us the current value of usestate, the initial problem was the console.logging straight from straight after changing, react logs what was in state before the change



 
  function checkGuess(){
    const colors = []
    
    if (guesses.length<6){ // only get 6 guesses
      for (let i=0; i<userInput.length; i++){
      if (userInput[i]===secretWord[i]){
        colors.push("green");
      } else if (secretWord.includes(userInput[i])){
        colors.push("yellow");
      } else {
        colors.push("gray");
      }
      
    }
    const guess = {
      userInput: userInput.split(''),
      colors
    }
    setGuesses(prev=>[...prev,guess])
    setuserInput('')

      if (userInput===secretWord.join('')){ // THIS IS THE WIN CONDTION, FOR SOME REASON IT DOESNT WORK.
      setGameWon(true)

    }

    }

  }

// i want to try use the different colors for the different values.
  return(
      <div>
        <Board
        guesses={guesses}
        />
      <input
      value={userInput}
      onChange ={saveInput}
      />
      <button
      onClick={checkGuess}
      >check</button>
      </div>
    
  )
}

export default App