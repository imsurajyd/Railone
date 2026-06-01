import React from 'react'
import rail from '../../assets/home/railway.avif'
import Button from '../ui/Button'

import iphone from '../../assets/icons/iphone.png'

const Hero = () => {
  return (
    <div className='w-full h-300 lg:h-160 bg-red-500 relative'>

        <img className="w-dvw h-full lg:h-full object-cover" src={rail} alt="rail" />

        <div className='absolute top-0 left-0 w-full h-full flex flex-col-reverse lg:flex-row items-center lg:justify-between p-8'>

            <img
            className='lg:relative lg:top-30 h-180 w-auto hover:scale-102 transition-all duration-300'
             src={iphone} alt="iphone" />

            <div className='bg-black/50 w-full lg:w-150 lg:h-145 rounded-3xl text-white p-10'>
                <h1 className='text-3xl lg:text-6xl font-extrabold text-center'>
                    Welcome to RailOne
                </h1>
                <p
                className='text-lg lg:text-2xl text-center mt-8 lg:mt-10'
                >
                    Your ultimate Railway travel companion. Seamlessly plan, book, and track your journey with RailOne — your all-in-one app for an effortless experience.
                </p>
                <h3 className='text-3xl font-bold text-center mt-10'>Download Now!</h3>
                <div className='flex justify-center flex-wrap mt-5 gap-5 lg:gap-8'>
                    <Button className='button-primary text-2xl px-8'>
                        Play Store
                    </Button>
                    <Button 
                    className='button-secondary text-2xl px-8 '>
                        App Store
                    </Button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Hero