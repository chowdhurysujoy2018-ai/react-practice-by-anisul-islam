import React, { useState } from 'react'

function OnchangeHandler() {
  const [userText, setUserText] = useState('Sujoy Chowdhury')
  const [submittedText, setSubmittedText] = useState('')

  const onChangeHandler = (e) => {
    setUserText(e.target.value)
  }

  const onFormSubmit = (e) => {
    e.preventDefault()
    setSubmittedText(userText) // only update when submit is clicked
  }

  return (
    <>
      <form
        onSubmit={onFormSubmit}
        className="mt-[20px] flex gap-[20px] max-w-[600px] m-auto border-1 py-[6px] px-[20px] rounded-2xl"
      >
        <input
          type="text"
          onChange={onChangeHandler}
          value={userText}
          placeholder="Type your name"
          className="flex-1"
        />
        <button
          type="submit"
          className="bg-[#005e00] px-[15px] py-[10px] text-[#fff] rounded-[6px] hover:cursor-pointer"
        >
          Submit
        </button>
      </form>

      <h3 className="text-center mt-[15px] text-2xl">
        User Text: <strong>{submittedText}</strong>
      </h3>
    </>
  )
}

export default OnchangeHandler
