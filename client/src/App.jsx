import React from 'react'
import { useState } from 'react'
import axios from 'axios';

const App = () => {

  const [url, setUrl] = useState("");
  const [short, setShort] = useState("");

  const handleClick = async () => {
    if (!url) return alert("Please enter the valid url");

    try {

      const res = await axios.post("http://localhost:5000/api/shorten", {
        originalUrl: url
      });

      setShort(res.data.shortUrl);

    } catch (err) {
      alert(err);
    }
  }

  return (
    <div className='min-h-screen w-full bg-[#0f0f1a] flex items-center justify-center'>
      <div className='text-center'>
        <h1 className='text-white text-4xl font-bold mb-4'>TinyUrl</h1>

        <p className='text-white mb-8'>Paste your long boring link. Get a short ones</p>
        <input type="text"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          className='w-full bg-white/10 text-white border border-white/20 focus:outline-none'
        />
        <button className='mt-6 text-white w-full bg-blue-600 font-bold py-3 rounded-xl'
          onClick={handleClick}>shorten now</button>

        {short && (
          <div className='text-white mt-6'>
            <p>Your short link: </p>
            <a href={short}
              className='mt-2 underline text-amber-600'>
                {short}
            </a>
          </div>
        )}
      </div>
    </div>
  )
}

export default App