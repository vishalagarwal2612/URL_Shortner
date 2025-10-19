//                  Script for URL Shortner using Express + JSON file + Router



// const urlInput = document.getElementById("urlInput");
// const ShortCodeInput = document.getElementById("codeInput");
// const clearInput = () => {
//     urlInput.value = "";
//     ShortCodeInput.value = "";
//     return ;
// };
// const AlreadyExist = async(Shortcode) => {
//     try {
//         const response = await fetch("/Links");
//         const Links = await response.json();
//         if(Links[Shortcode]) return true;
//         return false;
//     } catch (error) {
//         alert("Something went wrong, Please try again later!!");
//         console.error(error);
//     }
// };
// const PostLink = async (url,Shortcode) => {
//     try {
//         const response = await fetch("/AddLink",{
//             method : "POST",
//             headers : {"Content-type":"application/json"},
//             body : JSON.stringify({url,Shortcode})        
//         });
//         if(response.ok){
//             alert("Success!!");
//         }
//         else{
//             alert(await response.text());
//         }
//     } catch (error) {
//         console.error(error);
//     }
// };
// const GetCode = () => {
//     let code = "";
//     const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
//     for(let i = 0; i < 6; i++){
//         code += chars[Math.floor(Math.random()*62)];
//     }
//     return code;
// };
// const GenerateCode = async () => {
//     let code = GetCode();
//     let exist = await AlreadyExist(code);
//     while(exist){
//         code = GetCode();
//         exist = await AlreadyExist(code);
//     }
//     return code;
// };
// const AlreadyFull = async () => {
//     try {
//         const response = await fetch("/Links");
//         const Links = await response.json();
//         const keys = Object.keys(Links);
//         if(keys.length === 5) return true;
//         return false; 
//     } catch (error) {
//         alert("Something went wrong, Please try again later!!");
//         console.error(error);
//     }
// };
// const HandleSubmit = async (e) => {
//     e.preventDefault();
//     const url = urlInput.value.trim();
//     const Shortcode = ShortCodeInput.value.trim();
//     clearInput();
//     if(!url){
//         alert("Please give an URL !!");
//         return ;
//     }
//     const Full = await AlreadyFull(); 
//     if(Full){
//         alert("Already 5 Shortlinks created!!");
//         return ;
//     }
//     else if(!Shortcode){
//         const GeneratedShortCode = await GenerateCode();
//         PostLink(url,GeneratedShortCode);
//     }
//     else{
//         const exist = await AlreadyExist(Shortcode);
//         if(exist){
//             alert("Shortcode already exists, Please try again !!");
//             return ;
//         }
//         PostLink(url,Shortcode);
//     }
// };
// const submit = document.getElementById("SubmitButton");
// submit.addEventListener("click",HandleSubmit);



//                  Modified Script which included MongoDB and MVC Pattern

                      
// const urlInput = document.getElementById("urlInput");
// const ShortCodeInput = document.getElementById("codeInput");

// const HandleSubmit = async (e) => {
//     e.preventDefault();
//     const url = urlInput.value.trim();
//     const shortcode = ShortCodeInput.value.trim();
//     urlInput.value = "";
//     ShortCodeInput.value = "";
//     if(!url){
//         alert("Please enter URL!!");
//         return ;
//     }
//     try {
//         const response = await fetch("/AddLink",{
//             method : "POST",
//             headers : {"Content-type" : "application/json"},
//             body : JSON.stringify({url,shortcode})
//         });
//         if(response.ok){
//             alert("Success!!");
//         }
//         else{
//             if(response.status === 409) alert("Shortlink already exists!!");
//             else alert(await response.text()) ;
//         }
//     } 
//     catch (error) {
//         console.log(error);
//     }
// };

const CheckAuth = async () => {
    try {
        const response = await fetch("/CheckAuth");
        const data = await response.json();
        if(!data.isLoggedIn){
            const Elem = document.getElementById("logout");
            Elem.remove();
        } 
        else{
            const Elem1 = document.getElementById("register")
            Elem1.remove();
            const Elem2 = document.getElementById("login");
            Elem2.remove();
        }
    } catch (error) {
        console.error(error);
    }
};


// const submit = document.getElementById("SubmitButton");
// submit.addEventListener("click",HandleSubmit);
CheckAuth();

