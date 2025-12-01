import React, { useState} from "react";
import axios from "axios";
import { Link } from "react-router-dom";


const Sumantable = () => {
    const [getapidatas, setGetapidatas] = useState([]); 
    const [errorMessage, setErrorMessage] = useState('');

    
    const fetchData = async () => {
  
        if(!fetchData) {
            setErrorMessage('Back end problem ! ');
            console.log(errorMessage);    
                }                 
        else  {
                  const response = await axios.get('http://127.0.0.1:8000/table/');
                  console.log(response.data)
                  setGetapidatas(response.data)
                }};

    return (
      <div>
<br></br><br></br>
<h1 id='con'>FILE CONTENT</h1>
<table border="-" className='center'>
        <thead>
          <tr>          
            <th>ID-NO:</th>
            <th>FILE-NAME</th>
            <th>FILE-UPLOADED-DATE</th>
            <th>FILE-UPLOADED-TIME</th>
            <th>FILE-DATA</th>
          </tr>
          
        </thead>
        <tbody >

{getapidatas.map((data)=>(<tr 
  key={data.id}>
  <th id='dataid'>{data.id}</th>
  <th id='dataid'>{data.filename}</th>
  <th id='dataid'>{data.upload_date}</th>
  <th id='dataid'>{data.upload_time}</th>
  <th id='dataid'>{data.textdata}</th>
           
</tr>))}

          </tbody>
      </table>

<br></br><br></br>
<button  id='ind' onClick={fetchData}>REFRESH</button>
<Link   to="/search"><button id ='ind'>SEARCH PAGE</button></Link>
<Link  to="/"><button id ='ind'>HOME PAGE</button></Link>
</div>    
);

  };
  
  export default Sumantable;


