
import './App.css'
import {Suspense} from "react";
import Countries from './components/Countries/Countries'



function App() {
  const countries = fetch('https://openapi.programming-hero.com/api/all')
    .then(res => res.json())
  return (
    <>
      <p>comming...</p>

      <Suspense fallback={<p>⌛Downloading message...</p>}>
        <Countries messagePromise={countries} />
      </Suspense>
    </>
  )
}


export default App
