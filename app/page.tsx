"use client"
import Card from '@/components/Card'
import ModalPopUp from '@/components/ModalPopUp'
import React, { useState } from 'react'

export default function page() {
  // we are going to base on content inside the form ie "contentOne","contentTwo","contentThree", if there is no any content it will be null
  const [content,setContent] = useState<string | null>(null);


  return (
    <div className='w-full h-screen bg-orange-500 flex items-center justify-center relative'>

      {/* The Card is here */}
     <Card setContent={setContent}/>

     {/* The Pop Up */}
     {/* To ensure that Modal Pop Up only appears when the state is Open is True */}
     {
      content && <ModalPopUp content={content} setContent={setContent}/>
     }


    </div>
  )
}
