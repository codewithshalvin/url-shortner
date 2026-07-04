// import { useState } from 'react'
// import axios from "axios";
// import './App.css'
// function App() {
//   const [url,setUrl]=useState<string>("");
//   const [shortUrl,setShortUrl]=useState<string>("");
//   const shortenUrl=async()=>{
//     const response = await axios.post("http://localhost:3000/shorten",{url:url});
//     setShortUrl(response.data.shortUrl);
//   }
//   return (
//     <div>
//       <h1>URL SHORTNER</h1>
//       <input type ="text" placeholder="enter url" value={url} onChange={(e)=>setUrl(e.target.value)}/>
//       <button onClick={shortenUrl}>shorten</button>{
//         shortUrl && <h3>Short url: <a href={shortUrl}> {shortUrl} </a></h3>
//       }
//     </div>
//   );
      
// }

// export default App
import { useState } from 'react';
import axios from 'axios';
import './App.css';
function App(){
  const[url,setUrl]=useState<string>("");
  const[shortUrl,setShortUrl]=useState<string>("");
  const shortenUrl = async()=>{
    const response=await axios.post("http://localhost:3000/shorten",{url:url});
    setShortUrl(response.data.shortUrl);
  }
  return (
    <div className='container'>
      <div className='card'>
        <h1>URL SHORTNER</h1>
        <input type="text" placeholder="enter url" value={url} onChange={(e)=>setUrl(e.target.value)}/>
        <button onClick={shortenUrl}>shorten</button>{shortUrl && <h3>short url : <a href={shortUrl}>{shortUrl}</a></h3>}
      </div>
    </div>
  );
}

export default App;

