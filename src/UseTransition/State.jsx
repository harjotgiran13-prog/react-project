import {useState} from 'react';
import UseTransition from './UseTransition';

function Loader(){
    const [pending,setPending]=useState(false);
    //false means we tell there is no task which is pending in the file.
    // if we set true that means the task is pending and need some to load.
    //when click on button i set the state true
    const handleClick=async() => {
      <UseTransition/>
    }
    return(
        <>
            <h2>useTransition Hook in React</h2>
            <button disabled={pending} onClick={handleClick}>Click me</button>
        </>
    );
}
export default Loader;

//This is the simple task where we can simply used the useState hook to the working of loading or pending task.
//for the complex tasks we used useTransition Hook
//in complex tasks (time-taking tasks) multiple lines used and there, using useState hook make it more lenghty.
//instead we used the useTransition which exactly same.

/* Now, in this useState hook we set time that after sometime (which we can set) the pending state will
   update to "false"(no pending tasks left)
   in handleClick fun we used to set the time of 2sec that 2sec of processing the state will become to "false". 
   
   */ 