import { useState } from 'react'

import './App.css'
import ReduxCounter from './ProjectFolder/ReduxCounter'
import NavBar from './ProjectFolder/NavBar'
import PostDisplay from './ProjectFolder/PostDisplay'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <h1 style={{paddingLeft:"12px"}}>Welcome to redux</h1>
      {/* < ReduxCounter /> */}
      <NavBar />
      <PostDisplay />
      </>
)}

export default App
