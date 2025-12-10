import {useEffect, useState} from 'react';
import "./MyButton.css";
function MyButton()
{
    const [count,setCount]=useState(() => {
            const savedCount= localStorage.getItem('count');
            return(savedCount?Number(savedCount):0);

    });
        
    const [total,setTotal]=useState(1);  

    useEffect(() => {
            localStorage.setItem('count',count);
    },[count]);

    function increment()
    {
        setCount(count+1);
    }
    function decrement()
    {
            if(count>0)
            {
            setCount(count-1);
            }
    }
   

    return(
        <>
        <button className="my-btn" onClick={increment}>Click me</button>
       
        <button className="my-btn2" onClick={decrement}>Decrease</button>
        <p><b>Clicked {count} times</b></p>

        <button onClick={()=>setTotal(total*2)}>Total</button>
        <p><b>Clicked {total} times</b></p>
        </>
    );

    //return(count);    //count is variable which hold the current value.
    //return(setCount);     setCount is updator fun of useState which update the value of variable.

}
export default MyButton;