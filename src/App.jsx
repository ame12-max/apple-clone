
import Header from './components/header'
import React from 'react'
import './css/styles.css'
import Footer from './components/footer'
import FirstComponent from './components/FirstComponent'
import SecondComponent from './components/SecondComponent'
import ThirdComponent from './components/ThirdComponent'
import FourthComponent from './components/FourthComponent'
import FivthComponent from './components/FivthComponent'
import YoutubeVideos from './components/YoutubeVideos'
import {Route, Routes} from 'react-router-dom'

function App() {
  return (
 /*    <Routes>
      
     <Header />
     <Route path="/mac" element={<FirstComponent />} />
     <Route path="/second" element={<SecondComponent />} />
     <Route path="/third" element={<ThirdComponent />} />
     <Route path="/fourth" element={<FourthComponent />} />
     <Route path="/fivth" element={<FivthComponent />} />
     <Route path="/youtube-videos" element={<YoutubeVideos />} />
     <Route path="/footer" element={<Footer />} />
    

     <Footer />
  
    </Routes> */
    <>
    <Header />
    <FirstComponent />
     <SecondComponent />
     <ThirdComponent />
     <FourthComponent  />
     <FivthComponent  />
     <YoutubeVideos  /></>
  )
}

export default App
