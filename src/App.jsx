// import { useState } from 'react'

// function App() {
//   const {count, setCount} = useState(0);
//   const increment = () => setCount(count + 1);
//   const decrement = () => setCount(count - 1);

//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={increment}>+</button>
//       <button onClick={decrement}>-</button>
//       <button onClick={() => setCount(0)}>Reset</button>
//       <p>Increment by Butyok: </p>
//     </div>
//   )
// }
// export default App;

// import DraftEditor_starter from "./DraftEditor_starter";

// function App() {
//     return (
//         <div>
//             <DraftEditor_starter />
//         </div>
//     );
// }

// export default App;


import { Routes, Route } from "react-router-dom";
import Home from "./Home.jsx";
import About from "./About.jsx";
import Contact from "./Contact.jsx";
import Thankyou from "./Thankyou.jsx";
import Navbar from "./NavBar.jsx";

function App() {
  return (
    <>
    <Navbar />
    <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/thank-you" element={<Thankyou />} />
      </Routes>
    </>
  );
}

export default App;