import { useState } from 'react'
import './App.css'

function App() {
  const [email, setEmail] = useState('')
  const [error, setError] = useState(false)
  const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  const handleSubmit = (e) => {
    e.preventDefault()

    if (regex.test(email)) {
      setError(false)
      setEmail('')
    } else {
      setError(true)
    }
  }

  return (
    <>
      <main className='d-flex align-i-center just-c-center flex-column gap-2-5r'>

        <div className='text-center d-flex flex-column align-i-center gap-2r'>
          <img src="/assets/logo.svg" alt="Logo" />
          <div className='d-flex flex-column gap-1r'>
            <h1 className='color-gray-400 font-w-300 font-s-big'>We are launching <span className='color-blue-950 font-w-700'>soon!</span></h1>
            <h2 className='color-blue-950 font-w-300'>Subscribe and get notified</h2>
          </div>
        </div>

        <form className='d-flex gap-1r pos-r flex-column-mob'>
          <input type="email" placeholder='Your email address...' value={email} onChange={(e) => setEmail(e.target.value)} className={'pad-1r bor-rad-30 font-s-1r bor-1-s-gray-400 email-input' + (error ? ' error' : '')} />
          <i className={'error-message color-red-400 font-s-14 tr-a-03s-ea pos-a' + (error ? ' active' : '')} >Please provide a valid email address</i>
          <button type="submit" onClick={handleSubmit} className='color-w bg-blue-500 cursor-p tr-a-03s-ea pad-1-2-5r bor-rad-30 box-shadow-blue-200 font-w-600 notify-btn'>Notify Me</button>
        </form>

        <div className='d-flex align-i-center just-c-center'>
          <img src="/assets/illustration-dashboard.png" alt="" className='hero' />
        </div>

        <div className='d-flex flex-column align-i-center gap-1r'>
          <div className='d-flex align-i-center gap-1r'>
            <div className='bor-1-s-gray-400 bor-rad-50p pad-05r tr-a-03s-ea cursor-p social-link'><i className="fa-brands fa-facebook-f color-blue-500 tr-a-03s-ea"></i></div>
            <div className='bor-1-s-gray-400 bor-rad-50p pad-05r tr-a-03s-ea cursor-p social-link'><i className="fa-brands fa-twitter color-blue-500 tr-a-03s-ea"></i></div>
            <div className='bor-1-s-gray-400 bor-rad-50p pad-05r tr-a-03s-ea cursor-p social-link'><i className="fa-brands fa-instagram color-blue-500 tr-a-03s-ea"></i></div>
          </div>
          <p className='color-gray-400 font-s-14'>&copy; Copyright Ping. All rights reserved</p>
        </div>

      </main>
    </>
  )
}

export default App
