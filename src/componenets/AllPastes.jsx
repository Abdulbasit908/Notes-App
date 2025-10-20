import React from 'react'
import { FaEdit, FaEye, FaTrash, FaCopy, FaShareAlt, FaSearch } from 'react-icons/fa';
import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux'
import { removeFromPaste, resetAllPaste } from '../features/pasteSlice';

const AllPastes = () => {
  const [Search, setSearch] = useState('')
  const pastes = useSelector((state) => state.pastes.pastes)
  const dispatch = useDispatch()


  const handleDelete = (pasteId) => {
    dispatch(removeFromPaste(pasteId))
  }

  const handleCopy = (title, content) => {
    const combinedText = `${title}\n\n${content}`;
    navigator.clipboard.writeText(combinedText)
      .then(() => {
        toast.success("Copied to clipboard!")
      })
      .catch((e) => {
        toast.error("Failed to coied:", e)
      })
  }

  const handleShare = (paste) =>{
    if (navigator.share) {
      navigator.share({
        title: paste?.title,
        text: paste?.content,
        url : window?.location.href
      })
    }else{
      toast.error("Sharing not supported on this browser.")
    }
  }

  const filteredPastes = pastes.filter((paste) => {
    if (!Search) {
      return true; // Show all if Search is empty or null
    }

    return paste.title.toLowerCase().includes(Search.toLowerCase());
  });


  console.log(filteredPastes);

  return (
    <div className="flex flex-col items-center p-7 gap-4">
      <h1 className="text-3xl font-bold text-center my-6 text-cyan-400">📝 All Notes</h1>

      <div className="relative w-full max-w-xl">
        <input
          type="text"
          value={Search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search notes by title"
          className="w-full px-5 py-3 pr-12 rounded-3xl bg-white/10 backdrop-blur-md text-white placeholder-white/70 border border-black focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:border-cyan-400 transition duration-300 shadow-lg"
        />
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <FaSearch className="w-4 h-4 text-white/70" />
        </div>

        {/* Search Icon */}
        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-5 h-5 text-white/70"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 21l-4.35-4.35M17 11a6 6 0 11-12 0 6 6 0 0112 0z"
            />
          </svg>
        </div>
      </div>
      <div>
        <button  className='px-6 py-3 rounded-xl bg-gradient-to-r to-cyan-600 from-blue-700 text-white font-semibold shadow-lg hover:scale-105 hover:shadow-xl transition-all duration-300 ease-in-out backdrop-blur-md border border-white/20'
        onClick={()=>dispatch(resetAllPaste())}
        >
          Reset All
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-6">
        {filteredPastes.length > 0 ? (
          filteredPastes.map((paste, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-md border border-white/20 rounded-xl p-6 shadow-lg hover:scale-[1.02] hover:shadow-xl transition-all duration-300 text-white"
            >
              <h1 className="text-xl font-semibold text-cyan-400 mb-2 flex items-center gap-2">
                {paste.title}
              </h1>
              <h3 className="text-sm text-white/70">{paste.createdAt || paste.CreatedAt}</h3>
              {/* Action Buttons */}
              <div className="flex justify-end relative gap-2 mt-4 text-sm">
                <button className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/4 hover:bg-neutral-800  shadow transition">
                  <Link to={`/?pasteId=${paste?.id ?? paste?.Id}`}>
                    <FaEdit className="w-4 h-4" />
                  </Link>
                </button>

                <button className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/4 hover:bg-neutral-800  shadow transition">
                  <Link to={`/pastes/${paste?.id ?? paste?.Id}`}>
                    <FaEye className="w-4 h-4" />
                  </Link>
                </button>

                <button className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/4 hover:bg-neutral-800  shadow transition"
                  onClick={() => handleDelete(paste?.id)}>
                  <FaTrash className="w-4 h-4" />
                  {/* {delete} */}
                </button>

                <button className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/4 hover:bg-neutral-800  shadow transition"
                  onClick={() => handleCopy(paste?.title, paste?.content)}
                >
                  <FaCopy className="w-4 h-4" />
                  {/* {copy} */}
                </button>

                <button className="flex items-center gap-1 px-2 py-1 rounded-md bg-white/4 hover:bg-neutral-800  shadow transition"
                onClick={()=>handleShare(paste)}>
                  <FaShareAlt className="w-4 h-4" />
                  {/* {share} */}
                </button>
              </div>


            </div>
          ))
        ) : (
          <div className="text-center text-white text-lg mt-10">
            😕 No notes found.
          </div>
        )}
      </div>

    </div>

  )
}

export default AllPastes