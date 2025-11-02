import React from 'react'
import ToggleData from './ToggleData.json'
import ToggleList from './ToggleList'

function MainToggleApp() {
   return (
    <div>
        <ToggleList toggleListData={ToggleData}/>
    </div>
  )
}

export default MainToggleApp