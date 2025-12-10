import React from "react";

/*function Child({message,number}) {
  return (
    <div>
      <h2>Child Component</h2>
      <p>{message}</p>
      <p>Age: {number}</p>
    </div>
  );
}*/

//This component with same name i used the to transfer the data to parent component
function Child({sendMessage})
{
    function Click()
    {
        sendMessage("Hello, Parent Component");
    }
    return(
        <>
            <h1>Transfer Data from Child to Parent</h1>
            <button onClick={Click}>Send Message to parent</button>

        </>
    );
}

export default Child;
