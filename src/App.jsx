 
import { Suspense } from 'react';
import './App.css'
import Players from './components/Players/Players';

const playersPromise = fetch('/public/player.json')
.then(res => res.json());




function App() {

   //console.log(PlayerPromise)

  return (
    <>
       
      <h1>Dream Team</h1>
       <Suspense fallback={<h3>Player are loading...</h3>}>
           <Players playerPromise={playersPromise}></Players>
       </Suspense>
    </>
  )
}

export default App
