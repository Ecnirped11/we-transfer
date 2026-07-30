export const DownloadPage = () => {
   document.head.appendChild(style)

   const DownloadProperties: { title: string, size: string}[] = [
      {title: 'Purchase Order.pdf', size: '1.5 MB'},{title: 'Sample.docx', size: '320 KB'},{title: 'Drawing.dwg', size: '2.3 MB'},
      {title: 'Comparty Profile.pdf', size: '1.2 MB'},
   ]
   return `
      <div>
         <div class='card-frame'>
            <div class='title-frame'>
               <span class='title'>Your Files are ready</span>
               <span style='color: green; font-weight: 600; background: rgba(41, 232, 11, 0.12); padding: 0.5rem; border-radius: 8px; cursor: pointer;'>
                  ${DownloadProperties.length} Files
               </span>
            </div>
            <div class='download-frame'>
               ${ DownloadProperties.map(({ title, size }: { title: string, size: string}, index) => /*html*/`
                  <div class='docs-frame' style=' border-bottom:${index === DownloadProperties.length -1 && 'none'};'>
                     <span class="material-symbols-outlined icon">files</span>
                     <div style='display: flex; flex-direction: column;'>
                        <span style='font-weight: 500; color: white;'>${title}</span>
                        <span style='font-weight: 600; font-size: 0.8rem;'>${size}</span>
                     </div>
                  </div>
               `).join('')}
            </div>
            <div class='w-frame'>
               <div>
                  <span class="material-symbols-outlined">timelapse</span>
                  <span>Expires in 24 hourse</span>
               </div>
               <div>
                  <span class="material-symbols-outlined">report</span>
                  <span>Report a problem</span>
               </div>
            </div>
            <div class='btn'>
               <button id='download-btn'>
                  Download All
               </button>
               <button>
                  Open preview
               </button>
            </div>
         </div>
      </div>
   `
}

const style = document.createElement('style')
   style.textContent = /*css*/`
      .title{
         font-size: 1.2rem;
         font-weight: 600;
      }
      .btn {
         display: flex;
         justify-content: center;
         align-items: center;
         gap: 1rem;
         margin-top: 2rem;
         margin-inline: 1rem;
      }

      .btn button {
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
      .btn button:first-child {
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

      .btn button:first-child:hover {
         transform: translateY(-3px);

         box-shadow:
            0 18px 45px rgba(104,118,255,.45),
            0 0 55px rgba(88,217,255,.25);
      }
      .btn button:last-child:hover {
         background: rgba(255,255,255,.12);
         border-color: rgba(88,217,255,.4);

         transform: translateY(-3px);

         box-shadow:
            0 10px 35px rgba(88,217,255,.15);
      }
      .btn button:active {
         transform: scale(.97);
      }
      .w-frame {
         display: flex; padding: 1.2rem; align-items: center; justify-content: space-evenly;
      }
      .w-frame div {
         display: flex; flex-direction: row; align-items: center; gap: 0.2rem;
      }
      .w-frame div span {
         font-weight: 600;
      }
      .download-frame {
         display: flex; flex-direction: column;  border: 1px solid rgba(152, 152, 152, 0.31);  border-radius: 1.5rem;
         margin-inline: 1.5rem;
      }
      .docs-frame {
         display: flex; justify-content: flex-start; align-items: center;gap: 1rem; border-bottom: 1px solid rgba(152, 152, 152, 0.31);padding-inline: 1rem;padding-block: 1.2rem; cursor: pointer;
      }
      
      .card-frame {
         background:
            linear-gradient(
                  
                  rgba(8, 12, 28, 0.55) 0%,
                  rgba(16, 20, 40, 0.44) 45%,
                  rgba(0, 0, 0, 0.57) 100%
            ); backdrop-filter: blur(10px); border-radius: 3rem; 
            height: 40rem; box-shadow: rgba(50, 50, 93, 0.25) 0px 50px 100px -20px, rgba(0, 0, 0, 0.3) 0px 30px 60px -30px;
      }
      @media (max-width: 800px) {
         .card-frame {
            margin-bottom: 2rem;
         }
      }
      .icon {
         background: rgba(104, 104, 104, 0.24); padding: 0.6rem; border-radius: 5rem;
      }
      .title-frame {
         display: flex; flex-direction: row; justify-content: space-between; padding: 2rem;
      }
   `