import "./FormStyle.css"
export default function Modal({isVisible,errorMessage=null}){
    if (isVisible){
          return(
        <div id="modal">
            <div id="modal-content"> 
{/* <h1> the form has been submitted successufly</h1> */}
   <h1 style={{color: errorMessage ? "red" : "green"}}>
    {errorMessage != null 
    ? errorMessage
    : "the form has been submitted successufly"
}
    </h1> 
            </div>
        </div>
    );
    }
    else {
        return(<></>)
    }
  
}