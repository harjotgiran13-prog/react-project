import React, { useEffect, useState } from 'react';

function MyComponent() {
  const [count, setCount] = useState(0);
  const [total, setTotal] =useState(1)
  useEffect(() => {
    alert('Component mounted or dependency changed (but dependency array is empty)');
  });

  return (
    <div>
      <p>Count: {count}</p>
      <button onClick={() => setCount(count + 1)}>Increment Count</button>
      <button onClick={() => setTotal(total * 2)}>Multiplied Count{total}</button>

    </div>
  );
}
export default MyComponent;