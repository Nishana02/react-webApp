import React from 'react'

const Home = () => {
  const paraStyle={
    fontSize:"20px",
    textAlign:"center",
    marginTop:"50px",
    color:"white"

  }
  return (
    <>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ40PL6Gp6ErHfdS1_LYV1RcX3cVDuoWhdKkg&s" alt="" width={"180px"} style={{marginLeft:"690px",marginTop:"100px"}}/>
   <h1 className='text-center' style={{marginTop:"40px",fontSize:"60px",color:"white"}}>Welcome to React !</h1>
   <h2 className='text-center' style={{marginTop:"30px",fontSize:"40px",color:"white"}}>The library for building fast and interactive user interfaces.</h2>
   <div className="container w-75">
    <p style={paraStyle}>React is an open-source JavaScript library for building fast, dynamic, and interactive web applications. It allows developers to create reusable components, manage data efficiently, and deliver smooth user experiences. With its powerful virtual DOM and flexible architecture, React makes it easier to build modern, high-performance web interfaces that scale effortlessly.</p>
   </div>
   <div style={{marginTop:"150px"}}>
     <h2 className='text-center' style={{color:"white",marginTop:"80px"}}>Highlights</h2>
     <div style={{textAlign:"center"}}>
      <h5 style={{marginTop:"30px"}}>⚙️ Component-Based Architecture</h5>
      <h5>⚡ High Performance with Virtual DOM</h5>
      <h5>💡 Easy to Learn and Use</h5>
        
    </div>
   </div>
   </>
  )
}

export default Home