import React from 'react'
import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { addToPaste, updateToPaste } from '../features/pasteSlice'

const Home = () => {
  const [title, setTitle] = useState('')
  const [NoteValue, setNoteValue] = useState('')
  const [searchParams, setSearchParams] = useSearchParams()
  const pasteId = searchParams.get('pasteId')

  const dispatch = useDispatch()
  const pasteAll = useSelector((state) => state.pastes.pastes)

  useEffect(() => {
    if (pasteId) {
      const pasteFound = pasteAll.find((p) => p.id === pasteId)
      setTitle(pasteFound.title)
      setNoteValue(pasteFound.content)
    }
  }, [pasteAll])



  const createPaste = () => {
    const pasteData = {
      id: pasteId || Date.now().toString(),
      title,
      content: NoteValue,
      CreatedAt: new Date().toLocaleString()
    }
    if (pasteId) {
      // update existing Task
      dispatch(updateToPaste(pasteData))
    } else {
      // add new Task
      dispatch(addToPaste(pasteData))
    }

    setTitle('')
    setNoteValue('')
  }
  return (
    <div className='p-4 flex flex-col gap-4'>
      <div className='flex justify-center my-8 gap-10'>
        <input type="text"
          placeholder='Write the Title of note'
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className='w-full px-5 py-3 rounded-3xl bg-white/10 backdrop-blur-md text-white placeholder-white/70 border border-black focus:outline-none focus:ring-1/2 focus:ring-cyan-400 focus:border-cyan-400 transition duration-300 shadow-lg'
        />
        <button
          className='px-6 py-3 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out backdrop-blur-md border border-white/20'
          onClick={createPaste}>
          {
            pasteId ?
              'Update Note' :
              'Create Note'
          }
        </button>
      </div>
      <div className="w-full px-6 mt-10">
        {pasteId && (
          <h1 className="text-2xl font-bold text-cyan-400 animate-pulse mb-4">
            ✏️ Editing Note ID: {pasteId}
          </h1>
        )}

        <textarea
          placeholder="📝 Write notes here..."
          value={NoteValue}
          onChange={(e) => setNoteValue(e.target.value)}
          className="w-full h-[600px]  p-4 rounded-3xl bg-white/10 backdrop-blur-md border border-black text-white placeholder-white/70 focus:outline-none focus:ring-1 focus:ring-cyan-400 focus:border-cyan-400 resize-none shadow-lg transition-all duration-300"
        />
      </div>


    </div>
  )
}

export default Home