import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faSearch} from '@fortawesome/free-solid-svg-icons';
import axios from "axios";

function SearchEngine() {
  const [name, setName] = useState('');
  const [getobject, setGetobject] = useState([]);
  const [suggestions, setSuggestions] = useState([]);

 
  const handleSubmit = async () => {      

    try {
      const response = await axios.get('http://127.0.0.1:8000/search/', {
        params: {
          name: name
        }
      });
      const res = response.data;
      if (res[0].file.includes('')) {
        setGetobject(res);

        var newArray =[];
        
        for (let i=0;i<res.length;i++){
          newArray.push(res[i].textdata)          
        }
        var newstr=newArray.toString()
        var newstring=newstr.toLowerCase()
        if (newstring?.includes(name)) {
          let regex = /[a-zA-Z]+/g; 
          let result = newstring?.match(regex);  
          
          // let holevalues=[];
          let foundElements = [];
          let startvalues=[];
          for(let i=0;i<result.length;i++){
            if ((result[i]).includes(name)) {
              if((result[i]===name)){continue;}
              foundElements.push(result[i]); 
            }                   
            //e
          }
          const foundElement = [...new Set(foundElements)];
          console.log(foundElement)
          for(let i=0;i<foundElement.length;i++){
          if (foundElement[i].startsWith(name)){
          startvalues.push(foundElement[i])
          }          
          }
          
          setSuggestions(startvalues); 
        }
      } else {
        
      }
    } catch (error) {
      console.error('ERROR', error);
      // setErrorMessage('THIS TEXT IS NOT EXIST IN YOUR TEXTDATA !');
    }
  };

  const handleClick = (textdata) => {
    const lowerCasetextdata = textdata.toLowerCase();
    const boldName = `<span id='highlight'>${name}</span>`;
    const letters = lowerCasetextdata.split(name).join(boldName);
    return letters;
  };

  return (
    <div>
      <i><h1 id='sha'>SEARCH PAGE</h1></i>
      <button id='sear'><FontAwesomeIcon icon={faSearch} /></button>
      
      <input
  id='sinp'
  type='text'
  placeholder="Search...."
  value={name}
  onChange={(e) => {
    setName(e.target.value);
    handleSubmit(); // Call handleSubmit when input value changes
  }}
  list='views'
  autoComplete="off"
  onKeyPress={(e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  }}
/>
      {/* {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>} */}
      <br />
      <Link to="/table"><button id='ind'>INDEX</button></Link>
      <Link to="/"><button id='ind'>HOME PAGE</button></Link>



      <br /><br /><br />
      <table border='--' id='sta'>
        <thead id='sthe'>
          <tr>
            <th id='sthh'>ID</th>
            <th id='sthh'>NAME</th>
            <th id='sthh'>STORED DATE</th>
            <th id='sthh'>STORED TIME</th>
            <th id='sthh'>TEXT OF FILE</th>
          </tr>
        </thead>
        <tbody>
          {getobject.map((data) => (
            <tr key={data.id}>
              <td id='sth'>{data.id}</td>
              <td id='sth'>{data.filename}</td>
              <td id='sth'>{data.upload_date}</td>
              <td id='sth'>{data.upload_time}</td>
              <td id='sth' dangerouslySetInnerHTML={{ __html: handleClick(data.textdata) }}></td>      
            </tr>
          ))}
        </tbody>
      </table>
      <datalist id='views'>
  {suggestions.slice(0, 10).map((suggestion, index) => (
    <option key={index} value={suggestion}></option>
  ))}
</datalist>
      
    </div>
  );
}

export default SearchEngine;
