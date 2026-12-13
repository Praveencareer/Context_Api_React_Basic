import Card from "./components/Card"
import "./App.css"
import { useState } from "react"
import Context from "./components/Context";
const App = () => {
  const [count, setCount] = useState(0);
  return (
    <>
        <Context.Provider value={{ count, setCount, btnName:"Click"}}>
            <h1 id="heading">{count}</h1>
            <div className="card-container">
              <Card name="Sachin" email="sachin@gmail.com"/>
              <Card name="Dhoni" email="dhoni@gmail.com"/>
              <Card name="Virat" email="virat@gmail.com"/>
            </div>
        </Context.Provider>
    </>
  )
}

export default App
