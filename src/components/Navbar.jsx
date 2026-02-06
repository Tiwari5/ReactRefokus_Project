import React from 'react'
import Button from './Button'

const Navbar = () => {
  return (
    <div className='max-w-6xl  mx-auto py-4  flex items-center justify-between bg-zinc-900 border-b-2 border-zinc-700'> {/*yaha max-w jo h woh 1280 px lega ,aur mx-auto jo ekside space h usko x-axis me barabar dono side baat dega */}
   <div className='nleft flex items-center'>
     <img src='https://assets-global.website-files.com/6334198f239547d0f9cd84b3/63349803431f1562dccf1802_refokus%20logo.svg'
    alt='refokus logo' />
    <div className=' link flex gap-14 ml-20'>
        {["Home","Work","Culture","","News"].map((elem , index) =>  
        <a className='font-regular text-sm flex items-center gap-1' href='#'>
         {index===1 &&(<span style={{boxShadow: "0 0 0.45em #00FF19",}} className='inline-block w-1.5 h-1.5 bg-green-500 rounded-full'></span>)} {/* yaha inline block isliye use kiye h kyuki span ko w,h nahi de sakte h kyuki inline element h isliye usko block liye h, aur glow ke liye hum boxshadow use kiye h,aur style me doble{} lga h kyuki ek laga ho toh jsx likhte h aur do me object */}
            {elem.length===0 ? (<span className='w-0.5 h-5 bg-zinc-600'></span>):(elem)}</a>)} {/*yaha hum a tag bhi use kar sakte h par uske liye teen bar code likhna hota isliye array bnakar map liye h */}
    </div>  {/* isme maine image aur a tag ko ek div me rakhta hu taki unn sab me yeh apply ho aur button ko dusre div tag me */}
   </div>
   <Button />
    </div>
  ) 
}

export default Navbar