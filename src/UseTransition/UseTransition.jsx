import {useTransition} from 'react';
function UseTransition(){
    const [pending,setTransition]=useTransition();

    //By default the value is "false" (no pending task)
    //setTransition is a fun we call it when the loding time is completed.
    //After some specific time the pending state changed from "true" to "false"

    const handleClick=() => {
        setTransition(async() => {
            await new Promise(res=>setTimeout(res,2000))
        })
    }
    return(
        <div>
            <h2>UseTransition Hook in React</h2>
            {
                pending?
                <img style={{width:"100px", height: "100px"}} src="https://media1.tenor.com/m/Pq1cZiuhlEEAAAAC/rajinikanth.gif"/>
                :<button disabled={pending} onClick={handleClick}>Click me</button>
            }
            
        </div>   
    );
}
export default UseTransition;

/* When i click on button the the pending state will be "true" and takes time for loading the time we will 
   set 2sec or 5sec or any time we want to set for loading in setTransition function, this function we will 
   define in function.  Works like--> when button clicked the time start and after that 
   
   the pending state will "false* again.*/