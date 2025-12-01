
import FileUploadComponent from "./fileproperties/uploadfiles";
import Gettext from "./fileproperties/fileview";
import { Link } from "react-router-dom";

const WrapperComp=()=>{
 return(
    <>
    <FileUploadComponent/>
    <Gettext/>
    <Link   to="/table"><button id ='ind'>INDEX</button></Link>
    <Link   to="/search"><button id ='ind'>SEARCH PAGE</button></Link>
    </>    
 )
}
export default WrapperComp;