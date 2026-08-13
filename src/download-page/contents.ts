export const Contents  = () => {
   document.head.appendChild(style)
   
   return `
      <div class='content-frame'>
         <span style='font-size: 4rem; font-weight: 600;'>Ideas into impact.</span>
         <p style='font-size: 1rem; font-weight: 500;'>Transform ambitious goals into measurable results with technology built for modern businesses.</p>
         <div class='try-now'>
            <button id='download-btn'>Try it now</button>
            <a  href='#' style='color:black;'>Learn more about our free trial</a>
         </div>
      </div>
   `
}

const style =  document.createElement('style')
   style.textContent = /*css*/`
      .content-frame {
         height: 40rem;
         display: flex;
         flex-direction: column;
         gap: 2rem;
      }
      @media (max-width: 800px) {
         .content-frame {
            height: auto;
            margin-top: 4rem;
         }
      }
      .try-now {
         display: flex;
         flex-direction: row;
         align-items: center;
         gap: 1rem;
      }
      .try-now button {
         width: 220px;
         height: 56px;

         border: 1px solid rgba(255, 255, 255, 0.12);
         border-radius: 16px;

         background: rgba(255, 255, 255, 0.06);
         backdrop-filter: blur(18px);
         -webkit-backdrop-filter: blur(18px);

         color: #fff;
         font-size: 1rem;
         font-weight: 600;
         letter-spacing: .02em;

         cursor: pointer;

         transition:
            transform .25s ease,
            background .25s ease,
            border-color .25s ease,
            box-shadow .25s ease;
      }
      .try-now button:first-child {
         background: linear-gradient(
            135deg,
            #58d9ff,
            #6b7cff,
            #8a5cff
         );

         border: none;

         box-shadow:
            0 12px 35px rgba(104, 118, 255, .35),
            0 0 40px rgba(88, 217, 255, .15);
      }

      .try-now button:first-child:hover {
         transform: translateY(-3px);

         box-shadow:
            0 18px 45px rgba(104,118,255,.45),
            0 0 55px rgba(88,217,255,.25);
      }
      .try-now button:last-child:hover {
         background: rgba(255,255,255,.12);
         border-color: rgba(88,217,255,.4);

         transform: translateY(-3px);

         box-shadow:
            0 10px 35px rgba(88,217,255,.15);
      }
      .try-now button:active {
         transform: scale(.97);
      }
   `