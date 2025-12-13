import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function Acount() {
    setCount(count + 5);
  }
  function Decrease() {
    setCount(count - 5);
  }


  return (
  
    
    <div  className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      
      
      <div className="bg-white p-8 rounded-xl shadow-2xl  text-center">
        
     
        <h1 className="text-3xl font-bold mb-4 text-blue-700">
        Counter with a Step of 5
        </h1>
        
        
        <span className="text-6xl font-extrabold text-blue-600 block mb-10">
          {count}
        </span>
        
       <div className="flex gap-4">
        <button 
          onClick={Acount} 
          className="bg-green-500 hover:bg-green-600 text-white py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-md"
        >
        click to add 5
        </button>

        <button 
          onClick={Decrease} 
          className="bg-green-500 hover:bg-green-600 text-white  py-3 px-8 rounded-lg transition duration-300 transform hover:scale-105 shadow-md"
        >
        click to Decrease 5
        </button>
        </div>
      </div>

    </div>
  );
}

export default App;