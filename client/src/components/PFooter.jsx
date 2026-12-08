import { ArrowRight, ArrowUp, ChevronRight, Download, ExternalLink, FileDown, Heart, MailPlus } from 'lucide-react'
import { FaLinkedinIn } from "react-icons/fa";
import { SiGithub, SiInstagram, SiLeetcode } from "react-icons/si";
import React from 'react'
import Thirukkural from './ui/Thirukkural';
import { LiaTelegramPlane } from 'react-icons/lia';

const PFooter = () => {
    return (
        <div className='flex flex-col gap-12 bg-gray-900 text-gray-300 py-4 px-3 xs:px-6 lg:px-16 font-display'>
            <div className='grid grid-cols-12'>
                <div className='col-span-8 flex gap-8 w-full'>
                    <div className='space-y-8'>
                        <div className="space-y-4 text-start">
                            <div className="space-y-1">
                                <img src="/mano-pencil-use-dark.png" alt="Manohar" className="w-16 xs:w-20 md:w-24" />
                                <div className="w-12 border-t-2 border-amber-400"></div>
                            </div>
                            <p className="text-shadow-sm text-sm w-[450px]">Full-Stack Developer passionate about building clean, efficient, and impactful web experiences.</p>
                        </div>
                        <a href="mailto:mano.manohar.dev@gmail.com" target='_blank' className='flex text-start gap-4 border border-gray-700 shadow-[0_4px_25px_rgba(0,0,0,0.05)] rounded-xl p-4 w-fit'>
                            <MailPlus className='bg-violet-600 shrink-0 size-10 p-2 rounded-full' />
                            <div className='space-y-2'>
                                <h1 className='text-xs'>mano.manohar.dev@gmail.com</h1>
                                <p className='text-xs text-violet-400'>Let's build something amazing!</p>
                            </div>
                        </a>
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h2 className="font-extrabold text-lg">Follow Me</h2>
                                <div className="w-8 border-t-2 border-amber-400"></div>
                            </div>
                            <div className='flex gap-8'>
                                <a href='https://github.com/Manohar-K-dev' target="_blank" className='shadow-sm bg-transparent flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl p-4 border border-gray-600/70'>
                                    <SiGithub size={28} />
                                </a>
                                <a href='https://www.linkedin.com/in/manohar--k' target="_blank" className='shadow-sm bg-transparent flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl p-4 border border-gray-600/70'>
                                    <FaLinkedinIn size={28} />
                                </a>
                                <a href='https://leetcode.com/u/tYomjU7A4a' target="_blank" className='shadow-sm bg-transparent flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl p-4 border border-gray-600/70'>
                                    <SiLeetcode size={28} />
                                </a>
                                <a href='https://www.instagram.com' target="_blank" className='shadow-sm bg-transparent flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl p-4 border border-gray-600/70'>
                                    <SiInstagram size={28} />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className='space-y-6 w-full'>
                        <div className="space-y-1">
                            <h2 className="font-extrabold text-lg">Explore</h2>
                            <div className="w-8 border-t-2 border-amber-400"></div>
                        </div>
                        <div className='space-y-4 text-shadow-sm text-sm text-white/70'>
                            <a href="#home" className='flex gap-1 md:hover:ml-2 md:hover:text-amber-600 duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.05)]'>
                                <ChevronRight size={20} />
                                <h1>Home</h1>
                            </a>
                            <a href="#about" className='flex gap-1 md:hover:ml-2 md:hover:text-amber-600 duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.05)]'>
                                <ChevronRight size={20} />
                                <h1>About</h1>
                            </a>
                            <a href="#skills" className='flex gap-1 md:hover:ml-2 md:hover:text-amber-600 duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.05)]'>
                                <ChevronRight size={20} />
                                <h1>Skills</h1>
                            </a>
                            <a href="#projects" className='flex gap-1 md:hover:ml-2 md:hover:text-amber-600 duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.05)]'>
                                <ChevronRight size={20} />
                                <h1>Projects</h1>
                            </a>
                            <a href="#contact" className='flex gap-1 md:hover:ml-2 md:hover:text-amber-600 duration-300 shadow-[0_4px_25px_rgba(0,0,0,0.05)]'>
                                <ChevronRight size={20} />
                                <h1>Contact</h1>
                            </a>
                        </div>
                    </div>
                    <div className='space-y-6 w-full'>
                        <div className="space-y-1">
                            <h2 className="font-extrabold text-lg">Resources</h2>
                            <div className="w-8 border-t-2 border-amber-400"></div>
                        </div>
                        <div className='space-y-4 text-shadow-sm text-sm text-white/70'>
                            <a href="/Manohar_Resume.pdf" download className='flex gap-2 md:hover:ml-2 md:hover:text-amber-600 duration-300'>
                                <Download size={20} />
                                <h1>Resume</h1>
                            </a>
                            <a href="" className='flex gap-2 md:hover:ml-2 md:hover:text-amber-600 duration-300'>
                                <FileDown size={20} />
                                <h1>Certificate</h1>
                            </a>
                            <a href="/freelance" className='flex gap-2 md:hover:ml-2 md:hover:text-amber-600 duration-300'>
                                <ExternalLink size={20} />
                                <h1>Freelance</h1>
                            </a>
                        </div>
                    </div>
                </div>
                <Thirukkural />
            </div>
            <div className='flex items-center justify-between text-shadow-sm border border-gray-800 shadow-[0_4px_25px_rgba(0,0,0,0.05)] rounded-xl px-8'>
                <div className='flex gap-8 items-center'>
                    <div className='flex gap-2 bg-amber-400 text-black p-4 rounded-full w-fit'>
                        <LiaTelegramPlane size={24} />
                    </div>
                    <div className='space-y-2'>
                        <h1 className='text-lg font-semibold '>Let's Work <span className='text-amber-400'>Together!</span></h1>
                        <p className='text-sm'>Have a project in mind? or want to say hi? i'll get back to you as soon as possible!</p>
                    </div>
                </div>
                <div className='h-28 pointer-events-none select-none'>
                    <img src="/paint.png" alt="paint" className='h-full' />
                </div>
                <button target="_blank" className='flex items-center gap-2 bg-amber-400 px-8 py-4 text-sm font-semibold text-shadow-sm rounded-lg w-fit text-black cursor-pointer md:hover:bg-amber-600 duration-300' onClick={() => window.location.href = 'mailto:mano.manohar.dev@gmail.com'}>
                    <p>Get in Touch</p>
                    <ArrowRight size={18} />
                </button>
            </div>
            <div className='flex justify-between items-center text-xs border-t border-gray-800 pt-8 text-shadow-sm'>
                <h1>© {new Date().getFullYear()} <a href="https://www.linkedin.com/in/manohar--k" target="_blank" rel="noopener noreferrer" className='text-amber-400 md:hover:text-amber-600'>Manohar.</a> All rights reserved.</h1>
                <div className='flex gap-2'>
                    <Heart className='text-violet-400' size={16} />
                    <p>Crafted with passion & purpose</p>
                </div>
                <div className='flex items-center gap-2 md:hover:text-amber-600 duration-300 cursor-pointer group' onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                    <div className='border border-gray-600 shadow-sm rounded-full p-1 md:group-hover:border-amber-600 duration-300'>
                        <ArrowUp className='text-violet-400 md:group-hover:text-amber-600 duration-300' size={16} />
                    </div>
                    <p>Back to top</p>
                </div>
            </div>
        </div>
    )
}

export default PFooter