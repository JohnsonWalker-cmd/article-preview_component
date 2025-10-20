import { useState } from 'react'
import Drawers from './assets/images/drawers.jpg'
import Profile from './components/Profile'

export default function App() {
  const [ show , setShow] = useState(false)
  function handleClick(){
    setShow(!show)
  }

  
  return (
    <>
     <section className='bg-light-grayish-blue md:h-75 md:w-[850px] max-w-full rounded-2xl flex flex-col md:flex-row w-[350px]'>
        <div>
          <img
            src={Drawers}
            alt='a DRAWER'
            className='object-cover md:h-75 h-aut w-auto max-w-full flex-1 md:rounded-tl-2xl md:rounded-bl-2xl rounded-t-2xl md:rounded-tr-none'
          />
        </div>
        <article className='flex-2 p-6'>
          <h2 className='text-dark-grayish-blue font-bold md:text-xl mb-6 text-lg'>Shift the overall look and feel by adding these wonderful 
          touches to furniture in your home</h2>
          <p className='font-medium text-grayish-blue'>Ever been in a room and felt like something was missing? Perhaps 
          it felt slightly bare and uninviting. I’ve got some simple tips 
          to help you make any room feel complete.</p>


          <Profile show={show} handleClick={handleClick}/>
        </article>
     </section>
    </>
  )
}



