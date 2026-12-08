export const formValidation=(name,email,password)=>{
    const nameregex= /^[A-Za-z ]{2,50}$/.test(name)
   const  emailregex=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) 
    const  passwordregex=/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/.test(password)
   
    if(emailregex!==true){
       return "Enter correct mail "
    }
    else if(passwordregex!==true){
        return "Enter correct password"
    }
    else if(nameregex!==true){
       return "Enter correct name"
    }
    else{
        return null
    }
}