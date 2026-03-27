import React from 'react'
import Topbar from './Topbar/Topbar'
import Navbar from './Navbar/Navbar'
import Herosec from './Herosection/Herosec'
import Aboutus from './Aboutus/Aboutus'
import Aboutusbanner from './Aboutus/Aboutusbanner'
import Services from './Serivces/Services'
import Banner from './Banner/Banner'
import Faqs from './Faq/Faqs'
import Rule from './RuleFile/Rule'
import Testinomal from './Testinomal/Testinomal'
import Plane from './Our Plane/Plane'
import Testinomal2 from './Testinomal/Testinomal2'
import Advertisement from './Signupsetup/Advertisement'
import Fotter from './Fotter Section/Fotter'

const App = () => {
  return (
    <div className='font-sans'>
      <Topbar/> 
      <Navbar/>
      <Herosec/>
      <Aboutus/>
      <Aboutusbanner/>
      <Services/>
      <Banner/>
      <Faqs/>
      <Rule/>
      <Testinomal/>
      <Plane/>
      <Testinomal2/>
      <Advertisement/>
      <Fotter/>

    </div>
  )
}

export default App

