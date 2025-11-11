// // import About from "./components/About"
// // import Home from "./components/Home"
// // import Projects from "./components/Projects"

// import About from "./components/About"
// import Home from "./components/Home"
// import Projects from "./components/projects"


// function App() {
//   const obj = {
//     name: "sravani",
//     age: 26 
//   }
//   return (
//     <div>
//     <h1>hello</h1>
//     <About obj = {obj}/>
//     <Home name = "sravani"/>
//     <Projects/>
//     </div>
//   )
// }

import Child from './components/Child'

// const App = () => {
//   const user = {
//     name: "adam",
//     age: 25

//   }

//   return (
//     <>
//     <Card obj = {user}/>
//     </>
//   )
// }

import Card from './components/Card'
import Counter from './components/Counter'
import TextPrinting from './components/TextPrinting'
import Visible from './components/Visible'
import ArrayExample from './components/ArrayExample'
import ObjExample from './components/objExample'
import BasicUseEffect from './components/BasicUseEffect'
import CounterUseEffect from './components/counterUseEffect'
import FetchExample from './components/FetchExample'
import BasicExUseRef from './components/BasicExUseRef'
import UseMemoExample from './components/UseMemoExample'
import UseCallbackExample from './components/UseCallbackExample'
import CounterComponent from './components/CounterComponent'





function App() {
  const user = {
    name: "Sravani",
    age: 24,
    image: 'https://www.google.com/imgres?q=profile%20image&imgurl=https%3A%2F%2Fimg.freepik.com%2Ffree-vector%2Fblue-circle-with-white-user_78370-4707.jpg%3Fsemt%3Dais_hybrid%26w%3D740%26q%3D80&imgrefurl=https%3A%2F%2Fwww.freepik.com%2Ffree-photos-vectors%2Fprofile&docid=WIYPytbMl_8XfM&tbnid=lNBeKFie23pIHM&vet=12ahUKEwiy-pX_-MaQAxXZja8BHSu1O_UQM3oECB8QAA..i&w=740&h=740&hcb=2&ved=2ahUKEwiy-pX_-MaQAxXZja8BHSu1O_UQM3oECB8QAA'
  }
  return (
    <>
      {/* <Card obj = {user}/> */}
      {/* <Counter/> */}
      {/* <TextPrinting/> */}
      {/* <Visible/> */}
      {/* <ArrayExample/> */}
      {/* <ObjExample/> */}
      {/* <BasicUseEffect/> */}
      {/* <CounterUseEffect/> */}
      {/* <FetchExample/> */}
      {/* <BasicExUseRef/> */}
      {/* <UseMemoExample/> */}
      {/* <UseCallbackExample/> */}
      <CounterComponent/>
    </>
  )
}


export default App
