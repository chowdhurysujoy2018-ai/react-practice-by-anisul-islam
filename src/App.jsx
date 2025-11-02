import { useState } from 'react'
import './App.css'
import CardCoponent from './components/cardCoponents/CardCoponent'
import EvenyHandleUseState from './components/CounterAppOnclickHandle'
import ConditionalRednering from './components/conditionalRednering/ConditionalRednering'
import OnchangeHandler from './components/OnchangeHandler'
import FormDataCollect from './components/FormDataCollect'
import MainTodo from './components/todoApp/MainTodo'
import MainToggleApp from './components/toggleApp/MainToggleApp'
import UseEffectFetchCountryApp from './components/useEffectApp/UseEffectFetchCountryApp'
import Routing from './components/routes/Routing'
import ProtectNavbar from './components/protectRouter/ProtectNavbar'
import Layout from './components/protectRouter/Layout'



function App() {
 

  return (
    <>
      <h1 className='text-4xl text-center font-bold uppercase text-[#000000] mb-[10px] py-[10px] bg-[silver] sticky top-[0px] z-10'>Welcome to react learn step by step</h1>
      {/* <CardCoponent /> */}
      {/* <EvenyHandleUseState /> */}
      {/* <ConditionalRednering /> */}
      {/* <OnchangeHandler /> */}
      {/* <FormDataCollect /> */}
      {/* <MainTodo /> */}
      {/* <MainToggleApp /> */}
      {/* <UseEffectFetchCountryApp /> */}
      {/* <Routing /> */}
      {/* <ProtectNavbar /> */}
      <Layout />
    </>
  )
}

export default App
