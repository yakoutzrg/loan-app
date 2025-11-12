import "./FormStyle.css";
import Modal from "./Modal";
import { useState } from "react";
export default function LoanForm(){
    const [errorMessage,seterrorMessage]= useState(null);
    const [showModal,setshowModal] = useState(false);
   const [Inputs,setInputs] = useState({
    name:"",
    age:"",
    phoneNumber:"",
    isEmployee:false,
    salaryRange:"",
   });
   function handleFormSubmit(event){
     event.preventDefault();// lokan mndirhach browser y3aw ydir reload ki ydir l user submit
     seterrorMessage(null);
     let {age,phoneNumber} = Inputs;
    if (age<20 || age>60){
        seterrorMessage("The Age is not Allowed");
    }
    else if (phoneNumber.length<10 || phoneNumber.length>12){
        seterrorMessage("the phone number is not allowed");
    }
    
     setshowModal(true);
   }

   const btnIsDisabled = 
                Inputs.name == "" || 
                Inputs.age == "" ||      // return a boolean
                Inputs.phoneNumber == "";

  let btnClasses = btnIsDisabled ? "disabled" : "";
  function handleDivClick(){
    if(showModal){
    setshowModal(false);}
    
  }

    return(
        
        <div 
        onClick={handleDivClick}
        className="flex"
        style={{flexDirection:"column"}}>
            <form
            id="loan-form"
            className="flex"
            style={{flexDirection:"column"}}
            >
                <h1>Requesting a Loan </h1>
                 <hr></hr>
                  <label>Name:</label>
           <input 
           value={Inputs.name}
           onChange={(event)=>{
            setInputs({...Inputs, name: event.target.value});
           }}
           />
           <label>Age:</label>
           <input
           value={Inputs.age}
           onChange={(event)=>{
            setInputs({...Inputs, age: event.target.value});
           }}
           />
           <label>Phone Number :</label>
           <input
           value={Inputs.phoneNumber}
           onChange={(event)=>{
            setInputs({...Inputs, phoneNumber: event.target.value})
           }}
           />
             <label>Are you an employee ?</label>
             <input type="checkbox" 
             checked={Inputs.isEmployee}
             onChange={(event)=>{
                setInputs({...Inputs, isEmployee: event.target.checked})
             }}
             />
             <label>Salary</label>
             <select
             value={Inputs.salaryRange}
             onChange={(event)=>{
                setInputs({...Inputs, salaryRange: event.target.value});
             }}
             >
                <option>less than 500$</option>
                <option>between 500$ and 2000$</option>
                <option>above 2000$</option>
             </select>
             <button 
             className={btnClasses}
             id="sbtn"
             onClick={handleFormSubmit}
             disabled={btnIsDisabled}
             >submit</button>
            </form>
          <Modal errorMessage={errorMessage} isVisible={showModal}/>
        </div>
    );
}