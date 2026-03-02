import { useState, useEffect } from "react";

function FocusInput() {
    const inputRef = useref(null);
    //const [value, setValue] = useState("");

    useEffect(() => {
       console.log("It will execute on every render");
       console.log(inputRef.current.value);
    });

    return (
        <div>
            <input  type="text" ref={inputRef} placeholder="Type here" onChange={(e) => console.log(inputRef.current.value)} />
        </div>
    );
}

export default FocusInput;