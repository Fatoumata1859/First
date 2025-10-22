import { useState } from "react";

function TodoForme({onadd}) {
    const [input, setinput]=useState('');
    const handlesubmit =( )=>{
            if(input.trim()){
                onadd(input);
                setinput('');
            }
    }
    return(
             <div>
                <input value={input} onChange={e => setinput(e.target.value)} />
                <button onClick={handlesubmit}> Ajouter</button>

            </div>
    )
    
}export default TodoForme;