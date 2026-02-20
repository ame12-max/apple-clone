import {useState} from 'react'

 function UseStateExample() {

     const [count, setCount] = useState(0); 
     const [status, setStatus] = useState("even")        
     const countUpdater = () => {             
     setCount(count + 1);                 
     };   
     const statusUpdater = () =>{
        if (count % 2 === 0){
            setStatus(()=>{"odd"})
        }
     }          

  return (
     <div>                     
                        
      <h3>Count displayer: {count}</h3>   
      <h3>Status displayer: {status}</h3>   

      <button onClick= {countUpdater }>           
     ClickToIncreament               
     </button>        
      <button onClick= {statusUpdater }>           
     ClickToStatus               
     </button>        
     </div>        

  )
}


export default UseStateExample