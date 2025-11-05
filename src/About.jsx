import React from 'react'


const About = () => {
  return (
    <>
      <h1 className='text-center' style={{color:"#61dafb", marginTop:"100px",fontSize:"60px"}}>"The Journey of React...."</h1>
      <div className='container'>
        <p style={{fontSize:"20px",marginTop:"40px",color:"#61dafb"}}>React is one of the most influential front-end JavaScript libraries ever created. Its journey began at Facebook when the company faced challenges maintaining complex and dynamic user interfaces.</p>
        <h4 style={{marginTop:"30px"}}>📆 <span style={{fontSize:"20px",marginTop:"50px",color:"#61dafb"}}>Early Beginnings (2011-2013)</span></h4>
        <p style={{fontSize:"16px" ,marginTop:"40px",color:"#61dafb"}}>

In 2011, Jordan Walke, a software engineer at Facebook, developed the first prototype of React called FaxJS. It was designed to simplify how UI elements updated in response to data changes.
Facebook’s News Feed was among the first internal projects to use React’s concepts, and the results were impressive — faster rendering and more maintainable code.

React made its public debut when it was used in Instagram’s web interface. Encouraged by positive outcomes, Facebook decided to release React as an open-source project in May 2013 during the JSConf conference.</p>

<h4>🚀<span style={{fontSize:"20px",marginTop:"80px",color:"#61dafb"}}>Rise to Popularity (2014–2016)</span></h4>
<p style={{fontSize:"16px",marginTop:"30px",color:"#61dafb"}}>After its release, developers were initially skeptical about React’s unconventional ideas — especially its use of JSX (JavaScript XML), which mixes HTML with JavaScript logic.
However, once developers realized how powerful React’s Virtual DOM and declarative UI concepts were, its adoption grew rapidly.

In 2015, React introduced the React Native framework, enabling developers to build mobile apps using React principles — revolutionizing cross-platform development.</p>

<h4>🧩 <span style={{fontSize:"20px",marginTop:"80px",color:"#61dafb"}}>Maturity and Ecosystem Growth (2017–2019)</span></h4>
<p style={{fontSize:"16px",marginTop:"20px",color:"#61dafb"}}> React’s ecosystem matured quickly: <br />

Tools like Redux and React Router became popular for managing state and navigation.

The introduction of React Fiber (2017) — a complete rewrite of React’s core algorithm — improved rendering performance and responsiveness.

React’s documentation and community support grew tremendously, making it beginner-friendly yet powerful for large-scale applications.</p>
      </div>

      <h4 className='container' style={{marginTop:"80px", color:"#61dafb"}}>Key Facts</h4>
      <ul className='container' style={{color:"#61dafb"}}>
        <li>Developed and maintained by Meta (Facebook)</li>
        <li>Used by top companies like Netflix, Instagram, and Airbnb</li>
        <li>Has a rich ecosystem with tools like React Router, Redux, and Next.js</li>
      </ul>
    </> 
  )
}

export default About