import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import TelegramLogin from "./TelegramLogin";

function App() {
  const [count, setCount] = useState(0)
  
  const handleTelegramAuth = (user: any) => {
    console.log("Telegram user:", user);

    // Send to backend for verification
    fetch("http://localhost:3000/auth/telegram", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(user),
    });
  };

  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Login Telegram</h1>
          
        </div>
         <TelegramLogin
        botName="socsdsdbot"
        onAuth={handleTelegramAuth}
      />
      </section>

      <div className="ticks"></div>

      

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
