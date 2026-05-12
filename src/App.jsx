
import { Suspense } from 'react';
import './App.css'
import Countries from './components/countries/Countries'

const countriespromise=fetch('https://openapi.programming-hero.com/api/all')
.then(res=>res.json());

function App() {

  return (
    <>   
       
     <h1>React world on the go...</h1> 
     <Suspense fallback={<h2>Loading...</h2>}>
      <Countries countriespromise={countriespromise}></Countries>
     </Suspense>
     
    </>
  )
}

export default App
