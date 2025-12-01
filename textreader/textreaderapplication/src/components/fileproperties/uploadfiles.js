import React, { useState } from 'react';
import './file.css';


const FileUploadComponent = () => {
    const [selectedFile, setSelectedFile] = useState(null);
    const [errorMessage, setErrorMessage] = useState('');
    const [donemessage,setDonemessage]=useState('');


    const handleFileChange = (event) => {
        
        setSelectedFile(event.target.files);
        setErrorMessage(''); // Clear any previous error messages
        setDonemessage('');    
    };

        const handleUpload =async (event) => {
            if(!selectedFile){
                console.log('FILE NIT HAS')
                setErrorMessage('Please select an File!'); // Set error message if no image is selected

            } else {
                
            

        const formData = new FormData();
        for (let i = 0; i < selectedFile.length; i++)
        formData.append('file', selectedFile[i]);
        
        
        fetch('http://127.0.0.1:8000/upload/',{
            method: 'POST',
            body: formData
            
        
        });
        setDonemessage(' File uploaded sucessfully!'); 
        console.log('FILE UPLOADED')
    
    
    }
    };


    return (
        
        <div className="FileUploadContainer">
            
            <h2>Upload Files</h2>
            <input type="file" multiple onChange={handleFileChange} />
            {errorMessage && <p style={{ color: 'red' }}>{errorMessage}</p>}
            {donemessage && <p style={{ color: '#90EE90' }}>{donemessage}</p>}

            <button id='upbutton' onClick={handleUpload}>Upload</button>        
            
        </div>
        
        );};

        

export default FileUploadComponent;
