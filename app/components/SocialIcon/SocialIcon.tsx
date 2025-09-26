
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'

export function SocialIcon(){
  return (
      <div className="flex space-x-6 mb-10 text-white text-5xl relative z-10">
      <a href="https://www.instagram.com/rist.trs/" target="_blank" rel="noopener noreferrer">
        <FaInstagram className="hover:text-pink-500 transition-colors" />
      </a>
      <a href="https://www.linkedin.com/in/tarsisiusristo/" target="_blank" rel="noopener noreferrer">
        <FaLinkedin className="hover:text-blue-500 transition-colors" />
      </a>
      <a href="https://github.com/TarsisiusRisto" target="_blank" rel="noopener noreferrer">
        <FaGithub className="hover:text-gray-400 transition-colors" />
      </a>
    </div>
  )
}
