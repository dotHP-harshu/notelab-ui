import React, { useEffect } from 'react'

function Error({error, setError}) {
    useEffect(() => {
      const timer = setTimeout(() => {
        setError("")
      }, 2000);
    
      return () => {
        clearTimeout(timer)
      }
    }, [error])


    if(error === "") return ("")
    
    
  return (
    <p className='bg-bg-color px-4 py-1 border-2 border-border-color
     rounded-md text-red-400 text-base fixed bottom-6 left-1/2 -translate-x-1/2  '>
        {error}
    </p>
  )
}

export default Error
