import{ usestate,useeffect } from "react";

function Fetch(){
    const [value,setvalue]=usestate([]);
    useeffect(()=>{
        fetch("http://jsonplaceholder.typicode.com/users").then(res=>res.json()).then(data=>setvalue(data));

    },[]);
    return(
        <ul>
            {
                value.map(val=>(
                    <li key={val.id}>{val.name}</li>
                ))
            }
        </ul>
    );
}
export default Fetch;