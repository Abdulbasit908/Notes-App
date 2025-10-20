import React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams, useSearchParams } from 'react-router-dom'
import { addToPaste, updateToPaste } from '../features/pasteSlice'


const SpecificPaste = () => {
  const { id } = useParams()
  const allPaste = useSelector((p) => p.pastes.pastes)
  const pasteFound = allPaste.filter((p) => p?.id === id)[0]

  const pasteFormate = `Title:\n${pasteFound.title}\n\n Description:\n${pasteFound.content}`

  return (
    <div className='m-5'>
      <div className="w-full px-6 mt-10">

        <textarea
          value={pasteFound.title}
          className="text-xl font-bold w-full h-16 p-4 mb-4 rounded-xl bg-white/10 text-white resize-none"
        />

        <textarea
          value={pasteFound.content}
          className="text-base w-full h-[700px] p-4 rounded-xl bg-white/10 text-white resize-none"
        />

      </div>
    </div>
  )
}

export default SpecificPaste