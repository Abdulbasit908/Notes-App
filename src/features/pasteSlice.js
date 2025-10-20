import { createSlice } from '@reduxjs/toolkit'
import toast  from 'react-hot-toast'

const initialState = {
  pastes: localStorage.getItem('pastes')?
  JSON.parse(localStorage.getItem("pastes")) : [],
}

export const pasteSlice = createSlice({
  name: 'paste',
  initialState,
  reducers: {
    addToPaste: (state, action) => {

      if (action.payload.title === "") {
        toast.error('Title is empty!');
        return;
      }
      else if (action.payload.content === "") {
        toast.error('Content is empty!');
      return;
      }
      else {
      const paste = action.payload
      state.pastes.push(paste)
      localStorage.setItem("pastes", JSON.stringify(state.pastes))
      toast.success('Saved successfully!');
      }

    },
    updateToPaste: (state, action) => {

      const paste = action.payload
      const index = state.pastes.findIndex((p)=>{
        return p.id === paste.id
      })

      if(index >= 0){
        state.pastes[index] = paste
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
        toast.success('Updated successfully!')
      }
    },
    resetAllPaste: (state, action) => {
      state.pastes = []
      localStorage.removeItem("pastes")
    },
    removeFromPaste: (state, action) => {
      const PasteId = action.payload

      const index = state.pastes.findIndex((p)=>{
        return p.id === PasteId
      })

      if(index >= 0){
        state.pastes.splice(index, 1)
        localStorage.setItem("pastes", JSON.stringify(state.pastes))
        toast.success("Removed successfully!")
      }
    },
  },
})

// Action creators are generated for each case reducer function
export const { addToPaste, updateToPaste, resetAllPaste, removeFromPaste } = pasteSlice.actions

export default pasteSlice.reducer