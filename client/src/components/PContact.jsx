import { GithubIcon } from '@dev.icons/react'
import { FileText, Mail, MapPin, Map, PencilLine, Phone, PhoneCall, UserRound, MailPlus, BriefcaseBusiness, AlarmClock, Handshake } from 'lucide-react'
import { LiaTelegramPlane } from "react-icons/lia";
import React from 'react'

const PContact = () => {
    return (
        <div className="flex flex-col items-center text-center gap-8 mb-30">
            <div className="space-y-4">
                <h1 className="text-4xl font-extrabold">
                    Get <span className="text-amber-400">In</span> Touch
                </h1>
                <div className="flex flex-col items-center gap-2">
                    <p className="text-shadow-sm text-sm text-gray-500">
                        I'd Love to hear from you! Fill out the form or reach out using and of the option below
                    </p>
                    <div className="w-12 border-t-2 border-amber-400"></div>
                </div>
            </div>
            <div className='grid grid-cols-2 gap-8 w-full'>
                <div className='flex flex-col items-start text-start gap-6 rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-8 bg-white'>
                    <div className="space-y-4">
                        <div className="space-y-1">
                            <h2 className="font-extrabold text-lg">Let's Talk</h2>
                            <div className="w-8 border-t-2 border-amber-400"></div>
                        </div>
                        <p className="text-shadow-sm text-sm text-gray-800 mr-40">
                            Have a project in mind or just want to say hi? feel free to react out. I'll get back to you as soon as possible.
                        </p>
                    </div>
                    <form action="" className='text-sm flex flex-col gap-4 w-full text-shadow-sm'>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="" className='font-bold'>Your Name</label>
                            <div className='flex gap-4 border border-gray-300 rounded-lg p-2'>
                                <UserRound size={18} className='text-gray-800/70' />
                                <input type="text" placeholder='Enter your name' className='outline-none placeholder:text-gray-800/70 w-full text-amber-600' />
                            </div>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="" className='font-bold'>Email Address</label>
                            <div className='flex gap-4 border border-gray-300 rounded-lg p-2'>
                                <Mail size={18} className='text-gray-800/70' />
                                <input type="email" placeholder='Enter your email' className='outline-none placeholder:text-gray-800/70 w-full text-amber-600' />
                            </div>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="" className='font-bold'>Subject</label>
                            <div className='flex gap-4 border border-gray-300 rounded-lg p-2'>
                                <FileText size={18} className='text-gray-800/70' />
                                <input type="text" placeholder='What is this regarding?' className='outline-none placeholder:text-gray-800/70 w-full text-amber-600' />
                            </div>
                        </div>
                        <div className='flex flex-col gap-2'>
                            <label htmlFor="" className='font-bold'>Message</label>
                            <div className='flex gap-4 border border-gray-300 rounded-lg p-2'>
                                <PencilLine size={18} className='text-gray-800/70' />
                                <textarea name="message" id="message" rows={5} placeholder='Write your message here...' className='outline-none placeholder:text-gray-800/70 w-full text-amber-600 resize-none'></textarea>
                            </div>
                        </div>
                        <button type="submit" className='flex gap-2 bg-amber-400 px-4 py-2 rounded-lg w-fit cursor-pointer'>
                            <LiaTelegramPlane size={18} />
                            <p className='text-white text-shadow-sm'>Send Message</p>
                        </button>
                    </form>
                </div>
                <div className='space-y-5'>
                    <div className="flex flex-col items-start text-start gap-8 rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-8 bg-white">
                        <div className="space-y-1">
                            <h2 className="font-extrabold text-lg">Contact Information</h2>
                            <div className="w-8 border-t-2 border-amber-400"></div>
                        </div>
                        <div className='w-full space-y-4'>
                            <div className='flex justify-start items-center gap-10'>
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                                    <Mail className="size-6 text-amber-400" />
                                </div>
                                <div className='text-shadow-sm space-y-2'>
                                    <h1 className='font-bold text-sm'>Email</h1>
                                    <p className='text-xs text-gray-800'>mano.manohar.dev@gmail.com</p>
                                </div>
                                <a
                                    href="mailto:mano.manohar.dev@gmail.com"
                                    className='flex items-center justify-center md:hover:text-amber-400 md:hover:border-amber-400 cursor-pointer size-10 shrink-0 text-gray-800/70 border border-gray-300 rounded-lg p-2 ml-auto transition'>
                                    <MailPlus className='size-5' />
                                </a>
                            </div>
                            <div className="w-full border-t border-gray-300"></div>
                            <div className='flex justify-start items-center gap-10'>
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                                    <Phone className="size-6 text-amber-400" />
                                </div>
                                <div className='text-shadow-sm space-y-2'>
                                    <h1 className='font-bold text-sm'>Phone</h1>
                                    <p className='text-xs text-gray-800'>+91 82700 37073</p>
                                </div>
                                <a
                                    href="tel:+918270037073"
                                    className='flex items-center justify-center md:hover:text-amber-400 md:hover:border-amber-400 cursor-pointer size-10 shrink-0 text-gray-800/70 border border-gray-300 rounded-lg p-2 ml-auto transition'>
                                    <PhoneCall className='size-5' />
                                </a>
                            </div>
                            <div className="w-full border-t border-gray-300"></div>
                            <div className='flex justify-start items-center gap-10'>
                                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-amber-100/70">
                                    <MapPin className="size-6 text-amber-400" />
                                </div>
                                <div className='text-shadow-sm space-y-2'>
                                    <h1 className='font-bold text-sm'>Location</h1>
                                    <p className='text-xs text-gray-800'>Tamil Nadu, India</p>
                                </div>
                                {/* itha click pannathum google map Embed a map popup mathiri oru popup varanum
                                 athula map click pannathum google map kku poganum ippo irukuratha intha mathiri change pannanum */}
                                <a
                                    href="https://maps.app.goo.gl/DT4HZp3UFTFyEwcT8"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className='flex items-center justify-center md:hover:text-amber-400 md:hover:border-amber-400 cursor-pointer size-10 shrink-0 text-gray-800/70 border border-gray-300 rounded-lg p-2 ml-auto transition'>
                                    <Map className='size-5' />
                                </a>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col items-start text-start gap-8 rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-8 bg-white">
                        <div className="space-y-4">
                            <div className="space-y-1">
                                <h2 className="font-extrabold text-lg">Connect With Me</h2>
                                <div className="w-8 border-t-2 border-amber-400"></div>
                            </div>
                            <p className="w-full text-sm text-shadow-sm text-gray-800">
                                Let's connect and build something amazing together.
                            </p>
                        </div>
                        <div className='flex justify-between w-full'>
                            <a href='https://github.com/Manohar-K-dev' target="_blank" className='shadow-sm bg-white flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl px-8 py-3'>
                                <GithubIcon size={32} />
                                <h1>GitHub</h1>
                            </a>
                            <a href='https://www.linkedin.com/in/manohar--k' target="_blank" className='shadow-sm bg-white flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl px-8 py-3'>
                                <img src="/linkedin.svg" alt="LinkedIn" className='size-8' />
                                <h1>LinkedIn</h1>
                            </a>
                            <a href='https://leetcode.com/u/tYomjU7A4a' target="_blank" className='shadow-sm bg-white flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl px-8 py-3'>
                                <img src="/leetcode.svg" alt="LeetCode" className='size-8' />
                                <h1>LeetCode</h1>
                            </a>
                            <a href='https://www.instagram.com' target="_blank" className='shadow-sm bg-white flex flex-col items-center justify-center gap-4 text-sm text-shadow-sm rounded-xl px-8 py-3'>
                                <img src="/instagram.svg" alt="Instagram" className='size-8' />
                                <h1>Instagram</h1>
                            </a>
                        </div>
                    </div>
                </div>
            </div>
            <div className='grid grid-cols-5 gap-8 justify-between text-start w-full rounded-xl shadow-[0_4px_25px_rgba(0,0,0,0.05)] p-8 bg-white'>
                <div className='col-span-2 flex items-center'>
                    <div className='flex gap-8 items-center'>
                        <img src="/Message sent Animation.svg" alt="Open To Work" className='size-30 object-contain shrink-0' />
                        <div className='space-y-4'>
                            <div className="space-y-1 text-start">
                                <h2 className="font-extrabold text-lg">I'm Open to</h2>
                                <div className="w-8 border-t-2 border-amber-400"></div>
                            </div>
                            <p className="text-shadow-sm text-xs text-gray-800 w-[300px]">
                                Freelance work, full-time opportunities, and exciting collaborations.
                            </p>
                        </div>
                    </div>
                    <div className="h-20 shrink-0 border-l border-gray-300 ml-auto"></div>
                </div>
                <div className='flex items-center gap-4'>
                    <div className='rounded-xl bg-violet-100/70 text-violet-600 p-4'>
                        <BriefcaseBusiness />
                    </div>
                    <div className='text-shadow-sm space-y-2'>
                        <h1 className="text-sm font-bold">Freelance Projects</h1>
                        <p className="text-gray-800 text-xs">Available for new opportunities</p>
                    </div>
                    <div className="h-20 shrink-0 border-l border-gray-300"></div>
                </div>
                <div className='flex items-center gap-4'>
                    <div className='rounded-xl bg-green-100/70 text-green-600 p-4'>
                        <AlarmClock />
                    </div>
                    <div className='text-shadow-sm space-y-2'>
                        <h1 className="text-sm font-bold">Quick Response</h1>
                        <p className="text-gray-800 text-xs">I usually replay within 24 hours</p>
                    </div>
                    <div className="h-20 shrink-0 border-l border-gray-300"></div>
                </div>
                <div className='flex items-center gap-4'>
                    <div className='rounded-xl bg-blue-100/70 text-blue-600 p-4'>
                        <Handshake />
                    </div>
                    <div className='text-shadow-sm space-y-2'>
                        <h1 className="text-sm font-bold">Long-Term Work</h1>
                        <p className="text-gray-800 text-xs">Interested in building long term relationships </p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default PContact