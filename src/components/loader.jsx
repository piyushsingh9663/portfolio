import { motion } from "framer-motion";

const Loader = () => {

return(

<motion.div

initial={{opacity:1}}

exit={{opacity:0}}

className="
fixed
inset-0
bg-[#fafafa]
dark:bg-[#080808]
flex
items-center
justify-center
z-[9999]
"

>

<motion.h1

animate={{
opacity:[0,1,0]
}}

transition={{
repeat:Infinity,
duration:1.5
}}

className="
text-6xl
font-bold
text-slate-900
dark:text-white
"

>

Compiling Creativity...

</motion.h1>

</motion.div>

);

};

export default Loader;