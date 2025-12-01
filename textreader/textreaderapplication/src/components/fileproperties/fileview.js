import React, { useState } from 'react';
import axios from 'axios';
import './file.css';




function Gettext() {
  
  const [stringData, setStringData] = useState(null); 
  const [errorMessage, setErrorMessage] = useState('');


  const fetchData = async () => {
    
      if(!fetchData) {
          setErrorMessage('Back end problem ! ');
              }               
      else  {
                const response = await axios.get('http://127.0.0.1:8000/view/');
                setStringData(response.data);
                      }
                    }; 
  return (
    
    <div className='fileview'>
    <h2>-------------------------------------------------</h2>
    <div className="container"><h1>PDF TEXT</h1>
    <button id='viebutton' onClick={fetchData}> VIEW PAGE</button>
    {errorMessage && <p style={{color:'red'}}>{errorMessage}</p>}

       <p>{stringData}</p>
  <div className="blue"></div>
  <div className="green"></div>
  <div className="blue"></div>  
  </div>
  </div>
 );
  }

export default Gettext;