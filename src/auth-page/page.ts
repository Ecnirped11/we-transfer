export const LoginPage = () => {

   document.head.appendChild(style)
   const searchParams = new URLSearchParams(window.location.search)
   const params = searchParams.get('user_m')
   const cleaned = params
      ?.replace("b'", "")
      .replace("'", "");

   const decoded = atob(cleaned!);
   return /*html*/`
      <div class="login-wrapper">
         <div class='inner-frame'>
            <div class="card-frame login-card">
               <div class="title-frame">
                  <div>
                     <span class="log-title">Please Sign in to download</span>
                     <p>Enter your credentials to access your files.</p>
                  </div>
               </div>

               <div class="form-frame">

                  <div class="input-group">
                     <label>Email Address</label>
                     <input
                        type="email"
                        id='email' 
                        value=${decoded}
                        class='input'
                        placeholder="you@example.com"
                     />
                  </div>

                  <div class="input-group">
                     <label>Password</label>
                     <input
                        type="password"
                        id='password' class='input'
                        placeholder="••••••••••••"
                     />
                  </div>
                  
               </div>
               <div class="login-btn">
                  <button id='sign-in'>Sign In</button>
               </div>
            </div>
         </div>
      </div>
   `
}
const style = document.createElement('style')
   style.textContent = /*css*/`
      .inner-frame {
         background-color: white;
         width:90%;
         max-width:40rem;
         height: 30rem;
         display: flex;
         justify-content: center;
         align-items: center;
         border-radius: 20px;
         box-shadow: rgba(50, 50, 93, 0.25) 0px 6px 12px -2px, rgba(0, 0, 0, 0.3) 0px 3px 7px -3px;
      }
      .login-wrapper {
         display: flex;
         justify-content: center;
         align-items: center;
         height: 100vh;
         
         
      }
      @media (max-width: 800px){
         
      }
      .card-frame {
         width: 90%;
         max-width: 40rem;
         line-height: 1.5rem;
         
      }
      .log-title {
         font-size: 1.5rem; font-weight: 600; 
      }
      .title-frame {
         color: black;
      }
      .title-frame div p {
         font-size: 1rem; font-weight: 500;
      }
      .form-frame {
         display: flex; flex-direction: column; gap: 1.5rem;
      }
      .input-group {
         display: flex; flex-direction: column; gap: 0.5rem;
      }
      .input-group input{ 
         padding: 1rem; border: 0.8px solid grey; background-color: transparent; font-size: 1rem; outline: none; border-radius: 10px; color: black;
         border: 1px solid #c4c4c4;
      }
      .input-group label {
         font-weight: 500; color: black;
      }
      .options{
         display:flex;
         justify-content:space-between;
         align-items:center;

         font-size:.9rem;
      }

      .remember{
         display:flex;
         align-items:center;
         gap:.5rem;

         color:#cfd7e6;
      }


      .options a,
      .footer a{
         color:#58d9ff;
         text-decoration:none;
         font-weight:600;
      }

      .options a:hover,
      .footer a:hover{
         text-decoration:underline;
      }

      .footer{
         text-align:center;
         margin-top:1.5rem;

         color:#b7bfd4;
      }
   .login-btn {
    margin-block: 2rem;
}

.login-btn button {
    width: 100%;
    height: 58px;

    display: flex;
    align-items: center;
    justify-content: center;

    border: none;
    border-radius: 16px;

    background: linear-gradient(
        135deg,
        #42d7ff 0%,
        #5b7cff 50%,
        #8d5dff 100%
    );

    color: #fff;
    font-size: 1rem;
    font-weight: 700;
    letter-spacing: .03em;

    cursor: pointer;

    box-shadow:
        0 10px 30px rgba(91, 124, 255, .35),
        inset 0 1px rgba(255,255,255,.25);

    transition:
        transform .25s ease,
        box-shadow .25s ease,
        filter .25s ease;
}

.login-btn button:hover {
    transform: translateY(-3px);

    filter: brightness(1.08);

    box-shadow:
        0 18px 45px rgba(91,124,255,.45),
        0 0 30px rgba(66,215,255,.25);
   }

   .login-btn button:active {
      transform: translateY(0) scale(.98);

      box-shadow:
         0 8px 18px rgba(91,124,255,.3);
   }

   .login-btn button:focus-visible {
      outline: none;

      box-shadow:
         0 0 0 4px rgba(66,215,255,.2),
         0 18px 45px rgba(91,124,255,.45);
   }
   `