import {useState} from 'react';
import ExpensiveCalculation from './ExpensiveCal';
function Button()
{
    const [count,setCount]=useState(0);
    const [input,setInput]=useState(5);   

    const Expensive=useMemo(()=>ExpensiveCalculation(input)
    ,[input])

    function InputChange(e)
    {
        setInput(Number(e.target.value));
    }
    return(
    <>
        <h1>Example of useMemo</h1><hr/>
        <section>
            <h4>Counter</h4>
            <button className="my-btn" onClick={()=>setCount(count+1)}>Click me</button>
            <p>Current Count: {count}</p>
        </section><hr/>

        <section>
            <h4>Expensive Calculations</h4>
            Enter a number:
            <input type="number" value={input} onChange={InputChange}/>
            <p><ExpensiveCalculation number={input}/></p>
        </section>
    </>
);
}
export default Button;