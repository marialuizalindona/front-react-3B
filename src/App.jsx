import { useState } from 'react'

function App() {
  const [time_, setTime_] = useState('Grêmio')
  let time = 'Grêmio'

  function mudarTime() {
    setTime_ ('Palmeiras')
    time = 'Palmeiras'
    alert(time)
  }

    return(
      <div>
        <h1>Meu time é: {time_} </h1>
        <button onClick = {mudarTime}>Mudar de Time</button>
      </div>
    )
}

export default App;