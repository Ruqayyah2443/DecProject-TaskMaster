
const tabs = document.querySelectorAll(".card__tab")

        const headerLogin = document.getElementById("header-login")
        const headerSignup = document.getElementById("header-signup")

        const loginForm = document.getElementById("login")
        const signupForm = document.getElementById("signup")

        const loginAction = document.getElementById("actions-login")
        const signupAction = document.getElementById("actions-signup")

        tabs.forEach(function(tab){
            tab.addEventListener("click", function(){
                if(tab.textContent === "Login"){
                    console.log(tab.textContent)
                    headerLogin.classList.add("active")
                    headerSignup.classList.remove("active")
                    
                    loginForm.classList.add("active")
                    signupForm.classList.remove("active")

                    loginAction.classList.add("active")
                    signupAction.classList.remove("active")
                    

                }else if(tab.textContent === "Sign Up"){
                    headerSignup.classList.add("active")
                    headerLogin.classList.remove("active")

                    signupForm.classList.add("active")
                    loginForm.classList.remove("active")
                    
                    signupAction.classList.add("active")
                    loginAction.classList.remove("active")
                }
            })
        })

        const loginPassword = document.getElementById("login-password")
        const loginEmail = document.getElementById("login-email")
         const signupPassword = document.getElementById("signup-password")
        const signupEmail = document.getElementById("signup-email")
        const signupName = document.getElementById("signup-name")

        const loginBtn = document.getElementById("login-btn")
        const signupBtn = document.getElementById("signup-btn")

        const namePattern = /^[A-Za-z\s]+$/
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        const passwordPattern = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;

        let email, password, userName;
        let emailCorrect = false;
        let passwordCorrect = false;
        let userCorrect = false
        loginBtn.addEventListener("click", function(){
            window.location.href = "../../layout.html"
            // email = loginEmail.value.trim()
            // password = loginPassword.value.trim()
            // emailCorrect = emailPattern.test(email)
            // passwordCorrect = passwordPattern.test(password)
            // window.location.href = "layout.html"

            // if(emailCorrect && passwordCorrect){
                
            //     fetch ('https://nvmtqisivhyqyknxitmq.supabase.co/auth/v1/token?grant_type=password',{
            //         method: 'POST',
            //         headers: { 
            //             'Content-Type': 'application/json; charset=UTF-8',
                        
            //         },
            //         body: JSON.stringify({
            //             email: email,
            //             password: password,    
            //         }) 
            //     })
            //     .then(respo => {
            //         if (!respo.ok){
            //         throw new Error( `HTTP error! Status: ${respo.status}`)
            //         }
            //         return respo.json()
            //     })
            //     .then(respoResult => {
            //         // console.log(respoResult)
            //         // window.location.href = "layout.html"
            //         })
            //     .catch(respoErr => {
            //             console.error(respoErr)
                    
            //     })
          
                

            // }else{
            //     console.log("submission not sucessful")
            // }
        })

        signupBtn.addEventListener("click", function(){
            userName = signupName.value.trim()
            email = signupEmail.value.trim()
            password = signupPassword.value.trim()
            userCorrect = namePattern.test(userName)
            emailCorrect = emailPattern.test(email)
            passwordCorrect = passwordPattern.test(password)
            console.log(password, email, userName)

            if(userCorrect && emailCorrect && passwordCorrect){
                
                fetch ('https://nvmtqisivhyqyknxitmq.supabase.co/functions/v1/make-server-789385fc/signup',{
                    method: 'POST',
                    headers: { 
                        'Content-type': 'application/json; charset=UTF-8',
                        'apikey': '<YOUR-ANON-KEY>', 
                    },
                    body: JSON.stringify({
                        name: userName,
                        email: email,
                        password: password,    
                    }) 
                })
                .then(response => {
                    if (!response.ok){
                    throw new Error( `HTTP error status: ${response.status}`)
                    }
                    return response.json()
                })
                .then(responseResult => {
                    console.log(responseResult)
                    console.log("Submit sucessful")
                })
                .catch(respoError => {
                    console.error(respoError)

                })
                
            }else{
                console.log("submission not sucessful")
            }
            
        })

        