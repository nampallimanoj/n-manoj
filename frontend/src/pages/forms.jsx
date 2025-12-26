import {useState} from "react";
function Form (){
    const [name, setname]=usestate("");
    return(
<> 
<input
  type="text"
   placeholder="enter name"
onchange={(e) => setname(e.target.value)}
/>
<hr/>
<input type="password" placehoder="enter password"/>
<hr/>
<input type="email" placeholder="email id"/>
<p>your name:{name}</p>
</>
    );
}
export default form;