

export const Overlay = () => {
   document.head.appendChild(style)
   return `
      <div  class="overlay">
         <!-- Loading -->
         <div style='display: none;' id='loading'>
            <div class="status-card loading">
               <div class="loader"></div>
               <h2>Preparing your files...</h2>
               <p>
                  Please wait while we securely prepare your download.
               </p>
            </div>
         </div>
         <!-- Success -->
         <div style='display: none;' id='success'>
            <div class="status-card success">
               <div class="status-icon success-icon">
                     <span class="material-symbols-outlined">
                        check_circle
                     </span>
               </div>
               <h2>Download Ready</h2>
               <p>
                  Your files have been prepared successfully.
               </p>
               <button>Download Now</button>
            </div>
         </div>
         <!-- Failed -->
         <div style='display: none;' id='failed'>
            <div class="status-card failed">
               <div class="status-icon failed-icon">
                     <span class="material-symbols-outlined">
                        error
                     </span>
               </div>
               <h2>Something went wrong</h2>
               <p>
                  We couldn't prepare your files. Please try again.
               </p>
               <button onclick='window.location.reload()'>Try Again</button>
            </div>
         </div>
      </div>
   `
}
const style = document.createElement('style')
   style.textContent = /*css*/`
      .overlay{
         position:fixed;
         inset:0;

         display:flex;
         justify-content:center;
         align-items:center;

         background:rgba(6,10,24,.55);
         backdrop-filter:blur(14px);

         z-index:9999;
      }

      .status-card{
         width:min(420px,92vw);

         padding:2.5rem;

         border-radius:28px;

         display:flex;
         flex-direction:column;
         align-items:center;
         gap:1rem;

         text-align:center;

         background:
            linear-gradient(
                  rgba(10,18,35,.92),
                  rgba(20,25,48,.86)
            );

         border:1px solid rgba(255,255,255,.08);

         box-shadow:
            0 30px 80px rgba(0,0,0,.45),
            inset 0 1px rgba(255,255,255,.08);
      }

      .status-card h2{
         color:white;
         font-size:1.5rem;
      }

      .status-card p{
         color:#aeb8cf;
         line-height:1.6;
      }

      .status-icon{
         width:88px;
         height:88px;

         display:flex;
         justify-content:center;
         align-items:center;

         border-radius:50%;
      }

      .status-icon span{
         font-size:48px;
      }

      .success-icon{
         background:rgba(29,185,84,.15);
         color:#22c55e;

         box-shadow:0 0 35px rgba(34,197,94,.25);
      }

      .failed-icon{
         background:rgba(239,68,68,.15);
         color:#ef4444;

         box-shadow:0 0 35px rgba(239,68,68,.25);
      }

      .loader{
         width:72px;
         height:72px;

         border-radius:50%;

         border:5px solid rgba(255,255,255,.08);
         border-top-color:#59d8ff;
         border-right-color:#7d6cff;

         animation:spin .8s linear infinite;
      }

      .status-card button{
         margin-top:.8rem;

         width:100%;
         height:54px;

         border:none;
         border-radius:16px;

         background:linear-gradient(
            135deg,
            #59d8ff,
            #6c7cff,
            #8b5cff
         );

         color:white;
         font-weight:700;
         font-size:1rem;

         cursor:pointer;

         transition:.25s;
      }

      .status-card button:hover{
         transform:translateY(-2px);

         box-shadow:
            0 16px 40px rgba(91,124,255,.35);
      }

      @keyframes spin{
         to{
            transform:rotate(360deg);
         }
      }
   `