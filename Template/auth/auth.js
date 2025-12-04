
const tabs = document.querySelectorAll(".card__tab")

const headerLogin = document.getElementById("header-login")
const headerSignup = document.getElementById("header-signup")

const loginForm = document.getElementById("login")
const signupForm = document.getElementById("signup")

const loginAction = document.getElementById("actions-login")
const signupAction = document.getElementById("actions-signup")

    // const tabs = document.querySelectorAll(".options__btn");
const pill = document.querySelector(".options__pill");

 tabs.forEach((tab, index) => {
            tab.addEventListener("click", () => {
                // remove active class
                tabs.forEach(t => t.classList.remove("tab--active"));
                tab.classList.add("tab--active");

                // move the pill
                pill.style.left = `${6 + index * (pill.offsetWidth + 8)}px`;
            });
        });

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
            email = loginEmail.value.trim()
            password = loginPassword.value.trim()
            // userCorrect = namePattern.test.trim()
            emailCorrect = emailPattern.test(email)
            passwordCorrect = passwordPattern.test(password)

            if(emailCorrect && passwordCorrect){
                window.location.href = "../../layout.html"

            }else{
                console.log("submission not sucessful")
            }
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
                window.location.href = "../../layout.html"
            }else{
                console.log("submission not sucessful")
            }
            
        })

        