import React, { useContext } from 'react'
import { AppContext } from './utils/AppContext'
import AppProvideer from './utils/AppProvideer'
import Router from './routes/Router'

const App = () => {
  const {name} = useContext(AppContext)
  return (
    <AppProvideer>
         <Router/>
    </AppProvideer>
      
  )
}

export default App
