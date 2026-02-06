import React from 'react'

const Stripe = ({val}) => {
  return (
    <div className='w-[16.66%] px-5 py-4 border-t-[1.4px] border-b-[1.4px] border-r-[1.4px] border-zinc-600 flex justify-between items-center'>
        <img  className="h-6" src={val.url} alt='Language_logo' />
        <span className='font-semibold'>{val.number}</span>
    </div>
  )
}

export default Stripe