
import Lanyard from "../components/Lanyard/Lanyard"
import TextType from "../components/TextType/TextType"
import SplitText from "../components/SplitText/SplitText";
import BlurText from "../components/BlurText/BlurText";
import { SocialIcon } from "../components/SocialIcon/SocialIcon";
import DownloadCV from "../components/DownloadCV/downloadCV";

// Alternative with image sources
export const HeroSection =() =>{
    return(
     <section id="home" className="">
      <div className="container mx-auto pt-12 md:pt-0">
        <div className="grid grid-cols-12">
        <div className="col-span-12 pt-20 md:col-span-6 px-6">
          <div className="flex items-center h-full">
            <div className="flex flex-col gap-6 items-start">
              <div className="flex items-center gap-2">
                  <SplitText 
                    text="Hello,"
                    className="text-3xl md:text-5xl font-semibold"
                    delay={50}
                    duration={0.5}
                    ease="power3.out"
                    splitType="chars"
                    from={{ opacity: 0, y: 40 }}
                    to={{ opacity: 1, y: 0 }}
                  />
              </div>
              <div className="flex flex-col items-start text-7xl font-bold">
                <TextType 
                  text={["I'm Tarsisius Risto A"]}
                  typingSpeed={60}
                  pauseDuration={1500}
                  showCursor={true}
                  cursorCharacter="|"
                />
              </div>
              <BlurText text="I design and build interactive web experiences."
                delay={150}
                animateBy="words"
                direction="top"
                className="text-2xl mb-4"/>
              <DownloadCV />
              <SocialIcon/>
          </div>
          </div>
        </div>
        <div className="col-span-12 md:col-span-6 md:flex justify-center mt-8 md:mt-0 hidden">
          <Lanyard position={[0, 0, 20]} gravity={[0, -40, 0]}/>
        </div>
        </div>
      </div>
     </section>
    )
}