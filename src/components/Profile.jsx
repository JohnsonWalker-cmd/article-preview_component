import ProfileImage from '../assets/images/avatar-michelle.jpg'
import ShareIcon from '../assets/images/icon-share.svg'

export default function Profile({show , handleClick}){
    return (
        <>
            <section className='flex justify-between items-center mt-6'>
                <div className='flex gap-4 items-center'>
                    <img
                    src={ProfileImage}
                    alt='Michelle pic'
                    className='h-[40px] w-[40px] rounded-full max-w-full object-cover'
                    />
                    <div>
                        <h4 className='text-dark-grayish-blue font-bold'>Michelle Appleton</h4>
                        <p className='text-grayish-blue font-medium'>28 Jun 2020</p>
                    </div>
                </div>
                <div className='bg-grayish-blue flex justify-center items-center p-4 rounded-full relative' onClick={handleClick}>
                    <img
                    src={ShareIcon}
                    alt='Share icon'
                    className='max-w-full object-cover'
                    />

                    {show && <div className='absolute  bottom-[70px] right-1/2 translate-x-1/2  bg-dark-grayish-blue px-8 py-4 rounded-lg flex items-center gap-4 shadow-lg'>
                        <div className='absolute bg-dark-grayish-blue -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45'></div>
                        <p className='text-grayish-blue uppercase tracking-[0.3em] text-sm font-medium'>Share</p>
                        {/** Social Icons */}
                        <div className='flex gap-4'>
                            <i className="fa-brands fa-square-facebook text-white cursor-pointer"></i>
                            <i className="fa-brands fa-twitter text-white cursor-pointer"></i>
                            <i className="fa-brands fa-pinterest text-white cursor-pointer"></i>
                        </div>
                    </div>}
                </div>
            </section>
        </>
    )
}