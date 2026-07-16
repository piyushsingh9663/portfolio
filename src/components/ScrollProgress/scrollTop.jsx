import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

const ScrollTop = () => {

const [show,setShow]=useState(false);

useEffect(()=>{

const handleScroll=()=>{

setShow(window.scrollY>400);

}

window.addEventListener("scroll",handleScroll);

return ()=>window.removeEventListener("scroll",handleScroll);

},[]);

const scrollTop=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

if(!show) return null;

return(

<button

onClick={scrollTop}

className="
hidden
md:block
fixed
bottom-8
right-10
w-14
h-14
rounded-full
bg-red-500
text-white
shadow-lg
hover:scale-110
transition
z-50
"

>

<ChevronUp 
size={55}
className="items-center justify-center"/>

</button>

);

};

export default ScrollTop;