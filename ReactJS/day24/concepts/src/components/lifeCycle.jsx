import { useEffect, useState } from "react";

function LifeCycle() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Component Mounted");

        return () => {
            console.log("Component Unmounted");
        }
    }, []);

    useEffect(() => {
        console.log("Count Updated:", count);
    }, [count]);

    return (
        <div>
            <h2>Life Cycle Component</h2>
            <h3>Count: {count}</h3>
            <button onClick={() => setCount(count + 1)}>Increment Count</button>
        </div>
    )
}
export default LifeCycle;