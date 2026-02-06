import React from 'react'
import { motion } from "framer-motion"
const Marquee = ({imageUrl,direction}) => {
  return (
    <div className='flex w-full overflow-hidden gap-6 size-12 '>
       <motion.div
                initial={{ x: direction === "left" ? "0" : "-100%" }}
                animate={{ x: direction === "left" ? "-100%" : "0" }}
                transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                className="flex flex-shrink-0 gap-20 py-8 pr-24"
            >
    {imageUrl.map((url,index) =>(
        <img  key={index }  src={url} className='w-[8vh] '/>
        
    ))}
    </motion.div>

 <motion.div
                initial={{ x: direction === "left" ? "0" : "-100%" }}
                animate={{ x: direction === "left" ? "-100%" : "0" }}
                transition={{ ease: "linear", duration: 20, repeat: Infinity }}
                className="flex flex-shrink-0 gap-20 py-8 pr-24"
            >
    {imageUrl.map((url,index) =>(
        <img  key={index }  src={url} className='w-[8vh]'/>
        
    ))}
    </motion.div>
    </div>
  )
}

export default Marquee