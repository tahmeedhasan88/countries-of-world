import { Suspense } from 'react'
import './App.css'
import Countries from './Components/Countries'

function App() {
  
  const countries = fetch("https://openapi.programming-hero.com/api/all").then(res=>res.json())

  return (
    <>
     <HeadLine></HeadLine>
     <Suspense fallback={<h3>Loading...</h3>}>
      <Countries countries = {countries}></Countries>
     </Suspense>
    </>
  )
}

function HeadLine(){
  return(
    <h1>Countries of The World</h1>
  )
}

export default App
