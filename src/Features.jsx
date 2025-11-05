import React from 'react'
import Accordion from 'react-bootstrap/Accordion';

const Features = () => {
  return (
    <>
    <h1 style={{color:"#61dafb",marginTop:"100px",textAlign:"center"}}>🌟 React Features</h1>
    <Accordion defaultActiveKey="0" flush className='container w-50 mt-5'>
      <Accordion.Item eventKey="0">
        <Accordion.Header>⚙️ Component-Based Architecture</Accordion.Header>
        <Accordion.Body>
          React uses components — small, reusable pieces of code that represent parts of a user interface. This makes development faster, easier to maintain, and more organized.
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="1">
        <Accordion.Header>⚡ Virtual DOM</Accordion.Header>
        <Accordion.Body>
        React uses a Virtual DOM to improve performance. Instead of updating the entire page, it only re-renders the parts that actually change.
          </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="2">
        <Accordion.Header>💡 Declarative UI</Accordion.Header>
        <Accordion.Body>
          React lets developers describe what the UI should look like for a given state, and it handles the updates automatically when data changes.
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="3">
        <Accordion.Header>🔁 Reusable Components</Accordion.Header>
        
        <Accordion.Body>
          Build once, use anywhere! React components can be reused across pages and even different projects, saving time and effort.
        </Accordion.Body>
      </Accordion.Item>
      <Accordion.Item eventKey="4">
        <Accordion.Header>🧠 React Hooks</Accordion.Header>
        <Accordion.Body>
         ntroduced in React 16.8, Hooks allow you to use state and lifecycle features in functional components, making your code cleaner and simpler.
        </Accordion.Body>
      </Accordion.Item>
    
      <Accordion.Item eventKey="5">
        <Accordion.Header>📱 Cross-Platform Development</Accordion.Header>
        <Accordion.Body>
         With React Native, you can build mobile apps using the same React concepts and JavaScript codebase.
        </Accordion.Body>
      </Accordion.Item>
    </Accordion>
    </>
  )
}

export default Features