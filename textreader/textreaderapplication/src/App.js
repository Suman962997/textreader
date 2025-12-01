import React from 'react';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import WrapperComp from './components/WrapperComp';
import Sumantable from './components/tablecomponent/tablepage';
import SearchEngine from './components/search_engine/search engine';



function App() {
return (
<div>
<BrowserRouter>
<div>
      <Routes>
        <Route path='/' element={<WrapperComp/>}/>        
        <Route path="/table" element={<Sumantable/>}/>      
        <Route path="/search" element={<SearchEngine/>}/>  
        </Routes> 

        </div>
</BrowserRouter>
</div>

  );
}

export default App;
