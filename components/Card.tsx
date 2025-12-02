import React from 'react'

export default function Card({setContent}:{setContent:React.Dispatch<React.SetStateAction<string | null>>}) {
  return (
     <div className='w-1/4 h-[70vh] bg-green-500'>
      {/* The Top part of the card */}
      <div className='w-full h-[60vh] bg-blue-500 flex items-center justify-center text-2xl'>
        Top Card
      </div>
      {/* The Lower part of the card */}
      <div className='w-full h-[10vh] bg-pink-500 flex items-center justify-center'>
        {/* The button to open my Pop Up */}
        <button onClick={()=>setContent("contentOne")} className='px-6 py-2 rounded bg-white cursor-pointer'>
          View details
        </button>

      </div>

      </div>
  )
}
