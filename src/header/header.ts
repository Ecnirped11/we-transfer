export const Header = () => {
   document.head.appendChild(style)

   const route: { name: string}[] = [
      {name: 'Features'},{name: 'Pricing'},{name: 'use Cases'},{name: 'Resources'},{name: 'Login'}
   ]
   const searchParams = new URLSearchParams(window.location.search)
   const params = searchParams.get('user_m')
   return `
      <div class='headerFrame'>
         <div class='header-frame'>
            ${
               route.map(({ name }: { name: string}, index) => /*html*/`
                  <a href=${ index === 4? '/login?user_m='+params  : '#'}>${name}</a>
               `)
               .join('')
            }
         </div>
      </div>
   `
}

const style = document.createElement('style')
   style.textContent = /*css*/`
      .headerFrame {
         position: fixed;
         top: 0; margin: 1rem;z-index: 999;
         
      }
      @media (max-width: 800px) {
         .headerFrame {
            backdrop-filter: blur(10px); display: flex; justify-content: center;
            margin: 0;
            padding: 1rem;
            left: 0; right: 0;
         }
      }
      .header-frame {
         display: flex;
         align-items: center;
         gap: 1rem;
      }

      .header-frame a {
         position: relative;
         cursor: pointer;
         width: fit-content;
         font-weight: 500;
         text-decoration: none; white-space: nowrap;
         color: var( --text);
      }

      @media (max-width: 450px){
         .header-frame a {
            font-size: 0.7rem;
         }
      }

      .header-frame a::after {
         content: "";
         position: absolute;
         left: 0;
         bottom: -4px;

         width: 0;
         height: 2px;

         background: #6d7cff;
         border-radius: 999px;

         transition: width 0.3s ease;
      }

      .header-frame a:hover::after {
         width: 100%;
      }
   `