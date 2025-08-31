// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;

import React from 'react';
import BioCard from './components/BioCard';

function App() {
  return (
    <div>
      <BioCard
        name="Surya"
        age={24}
        bio="Full-stack learner with Django expertise, exploring React and Docker for modern web development."
      />
    </div>
  );
}

export default App;
