import { usestate} from "react";
function count(){
    const [value,setvalue]=usestate(0);
    return(
        <>
        <p>count:{count}</p>
        <button onclick={()=>setvalue(value+1)}>increase</button>
        </>
    );
}
export default count;