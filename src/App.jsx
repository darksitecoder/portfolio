import React, { useState, useEffect } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Draggable } from "gsap/Draggable";
import "remixicon/fonts/remixicon.css";
import { BsFillTelephoneFill } from "react-icons/bs";
import { BsFillEnvelopeFill } from "react-icons/bs";
import { BsLinkedin } from "react-icons/bs";
import { BsInstagram } from "react-icons/bs";
import { BsGithub } from "react-icons/bs";
import AOS from 'aos';
import 'aos/dist/aos.css';


// Register Draggable plugin
gsap.registerPlugin(Draggable);

function App() {
  
  let [showContent, setShowContent] = useState(false);
  const [activeAccordion, setActiveAccordion] = useState(null);
  
  const handleResumeClick = () => {
    // Play audio immediately
    const audio = new Audio('/gta-san-andreas-ah-shit-here-we-go-again.mp3');
    audio.play();
    
    // Open PDF after 5 seconds
    setTimeout(() => {
      window.open('/Sumit Resume.pdf', '_blank');
    }, 3000);
  };

  useGSAP(() => {
    const tl = gsap.timeline();

    tl.to(".vi-mask-group", {
      rotate: 10,
      duration: 2,
      ease: "Power4.easeInOut",
      transformOrigin: "50% 50%",
    }).to(".vi-mask-group", {
      scale: 10,
      duration: 2,
      delay: -1.8,
      ease: "Expo.easeInOut",
      transformOrigin: "50% 50%",
      opacity: 0,
      onUpdate: function () {
        if (this.progress() >= 0.9) {
          document.querySelector(".svg").remove();
          setShowContent(true);
          this.kill();
        }
      },
    });
  });

useGSAP(() => {
  if(!showContent) return;

  gsap.to(".main", {
    scale: 1,
    rotate: 0,
    duration: 2,
    delay: "-1",
    ease: "Expo.easeInOut",
    // transformOrigin: "50% 50%",
  });

  gsap.to(".sky", {
    scale: 1.1,
    rotate: 0,
    duration: 2,
    delay: "-.8",
    ease: "Expo.easeInOut",
    // transformOrigin: "50% 50%",
  });
  gsap.to(".bg", {
    scale: 1.1,
    rotate: 0,
    duration: 2,
    delay: "-.8",
    ease: "Expo.easeInOut",
    // transformOrigin: "50% 50%",
  });
  
  
  let mm = gsap.matchMedia();

mm.add({
  // mobile
  "(max-width: 767px)": () => {
    gsap.to(".charecter", {
      scale: 0.39,
      x: "-50%",
      bottom: "75%",
      rotate: 0,
      duration: 2,
      delay: 0.8, // delay should be in seconds, not negative string
      ease: "Expo.easeInOut",
    });
  },

  // medium and larger screens
  "(min-width: 768px)": () => {
    gsap.to(".charecter", {
      scale: 0.39,
      x: "-50%",
      bottom: "-75%",
      rotate: 0,
      duration: 2,
      delay: 0.8,
      ease: "Expo.easeInOut",
    });
  }
});
  gsap.to(".text", {
    scale: 1,
    rotate: 0,
    duration: 2,
    delay: "-.8",
    ease: "Expo.easeInOut",
    // transformOrigin: "50% 50%",
  });


  const main = document.querySelector(".main");

  main?.addEventListener("mousemove",  function(e){
const xMove = (e.clientX / window.innerWidth - 0.5) *40;
// console.log(xMove);
gsap.to(".main .text", {
  x: `${ xMove * 0.4}%`,
});
gsap.to(".sky", {
  x: `${ xMove * 0.1}%`,
});
gsap.to(".bg", {
  x: `${ xMove * 0.2}%`,
});



  });
}, [showContent]);

useEffect(() => {
  if (!showContent) return;

  const carouselTrack = document.querySelector('.carousel-track');
  const carouselWrapper = document.querySelector('.carousel-wrapper');
  
  if (carouselTrack && carouselWrapper) {
    const items = carouselTrack.querySelectorAll('.carousel-item');
    const itemWidth = items[0].offsetWidth;
    const totalWidth = itemWidth * items.length;
    const wrapperWidth = carouselWrapper.offsetWidth;
    
    // Calculate bounds for 4 items
    const maxScroll = -(totalWidth - wrapperWidth);
    
    // Initialize Draggable with improved settings
    const draggable = Draggable.create(carouselTrack, {
      type: "x",
      inertia: true,
      bounds: {
        minX: maxScroll,
        maxX: 0
      },
      onDrag: function() {
        // Handle infinite scroll
        const currentX = this.x;
        if (currentX <= maxScroll) {
          gsap.set(carouselTrack, { x: 0 });
        } else if (currentX >= 0) {
          gsap.set(carouselTrack, { x: maxScroll });
        }
      },
      onDragEnd: function() {
        // Add smooth deceleration
        gsap.to(carouselTrack, {
          duration: 0.5,
          ease: "power2.out"
        });
      }
    });

    // Add touch support for mobile
    carouselTrack.addEventListener('touchstart', function(e) {
      e.preventDefault();
    }, { passive: false });

    // Cleanup
    return () => {
      if (draggable[0]) {
        draggable[0].kill();
      }
      carouselTrack.removeEventListener('touchstart', function(e) {
        e.preventDefault();
      });
    };
  }

  AOS.init({
    duration: 1000, // animation duration
    once: true, // whether animation should happen only once
  });

}, [showContent]);

const toggleAccordion = (index) => {
  setActiveAccordion(activeAccordion === index ? null : index);
};

  return (
    <>
      <div className="svg flex items-center justify-center fixed top-0 left-0 z-[100] w-full h-screen overflow-hidden bg-[#000]">
        <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice">
          <defs>
            <mask id="viMask">
              <rect width="100%" height="100%" fill="black" />
              <g className="vi-mask-group">
                <text
                  x="50%"
                  y="50%"
                  fontSize="250"
                  textAnchor="middle"
                  fill="white"
                  dominantBaseline="middle"
                  fontFamily="Arial Black"
                >
                  VI
                </text>
              </g>
            </mask>
          </defs>
          <image
            href="./bg.png"
            width="100%"
            height="100%"
            preserveAspectRatio="xMidYMid slice"
            mask="url(#viMask)"
          />
        </svg>
      </div>

      {showContent && (
        <div className="main w-full rotate-[-10deg] scale-[1.7] bg-black">
          <div className="landing w-full h-screen bg-black relative overflow-hidden">
            <div className="navbar absolute top-0 left-0 z-[10] w-full py-10 px-10 ">
              <div className="logo flex gap-7 justify-between md:justify-start">
                <div className="lines flex flex-col gap-[5px]">
                  <div className="line w-10 h-1 bg-white"></div>
                  <div className="line w-6 h-1 bg-white"></div>
                  <div className="line w-3 h-1 bg-white"></div>
                </div>
                <h3 className="text-white text-4xl -mt-[10px] leading-none font-bold">
                  Sumit Pal
                </h3>
              </div>
            </div>

            <div className="imagediv relative overflow-hidden w-full h-screen">
              <img
                className="sky absolute scale-[1.5] top-0 left-0 w-full h-full object-cover"
                src="./sky.png"
              />
              <img
                className="bg absolute scale-[1.9] rotate-[-3deg] top-0 left-0 w-full h-full object-cover"
                src="./bg.png"
                alt=""
              />
               <div className="text absolute flex flex-col gap-4 text-white top-40 left-1/15 md:top-20 md:left-1/3 text-center md:text-left  scale-[1.5] rotate-[-10deg]">
                <h1 className="md:text-[6rem] text-[4rem] leading-none md:-ml-20">Frontend</h1>
                <h1 className="md:text-[6rem] text-[4rem] leading-none ml-30 md:ml-60">UI/UX</h1>
                <h1 className="md:text-[6rem] text-[4rem] leading-none md:-ml-20">Project M.</h1>
              </div>
              <img
                className="charecter absolute md:-bottom-[70%] -bottom-[0%] left-1/2 -translate-x-1/2 md:scale-[0.4] "
                src="./sumit.png"
                alt=""
                />
                </div>

             

            <div className="btmbar text-white absolute bottom-0 left-0 w-full py-5 px-10 bg-gradient-to-t from-black to-transparent">
              <div className="flex gap-4 items-center justify-center md:justify-start">
                <i className="text-4xl ri-arrow-down-line"></i>
                <h3 className="text-xl font-[Helvetica_Now_Display]">
                  Scroll Down
                </h3>
              </div>
              <img
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-[55px] hidden md:block"
                src="./ps5.png"
              />
            </div>
          </div>

          <div className="w-full h-full flex px-3 items-center justify-center bg-black" data-aos="fade-up" data-aos-delay="300">
            <div className="cntnr w-full  h-full grid md:grid-cols-2">
            <div className="limg flex justify-center items-center w-[100%]">
              <img className="w-[60%] md:h-[80%] " src="./imag.png"/>
            </div>
            <div className="rg w-[100%] md:py-20 text-center md:text-left">
              <h1 className="text-white text-6xl font-bold">About Me</h1>
              <p className="text-white mt-5 text-xl font-[Helvetica_NOw_Display]">
              I am an experienced Frontend Developer with a strong background in building responsive, user-centric web interfaces. I specialize in delivering clean, modern, and innovative designs that ensure optimal performance and intuitive user experiences. In addition to development, I play an active role in project management by coordinating with international clients, gathering requirements, planning timelines, and ensuring the timely execution of deliverables.
              </p>
              <p className="text-white  text-xl font-[Helvetica_NOw_Display]">
              I work effectively within cross-functional teams, aligning technical execution with business objectives. My approach emphasizes quality, scalability, and attention to detail. I am committed to continuous growth and consistently aim to deliver solutions that enhance usability, meet stakeholder goals, and maintain high standards of design and functionality.


              </p>
              
              <button 
                className="resume bg-yellow-500 text-black px-5 py-5 text-3xl mt-10 cursor-pointer"
                onClick={handleResumeClick}
              >
                Download Now
              </button>
            </div>
            </div>
            
          </div>
          <div className="experience w-full h-full  bg-black my-10 md:my-0">
            <h1 className="text-white text-6xl font-bold md:ml-10 pb-10 text-center md:text-left">Experience</h1>
            </div>
          {/*<div className="carousel-wrapper overflow-hidden relative w-full md:h-[500px]  pb-20 bg-black">
            <div className="carousel-track flex w-max cursor-grab active:cursor-grabbing">
              <div className="carousel-item w-[100vw] mx-5 md:w-[55vw] h-full p-10">
               <div className="md:flex items-center justify-between"> 
                <h2 className="text-white text-2xl font-bold font-[Helvetica_NOw_Display]">
                  Wezen Education PVT. LTD.
                </h2>
                <h3 className="text-white text-xl font-[Helvetica_NOw_Display] font-bold" >
Apr 2022 - Nov 2023 
                </h3>
                </div>
                <h2 className="text-white text-xl font-bold my-3 font-[Helvetica_NOw_Display]">
                 FRONTEND WEB DEVELOPER
                </h2>
                <p className="text-white text-xl font-[Helvetica_NOw_Display]">
                As a Frontend Developer and Web Operations Specialist, I optimized website performance, enhanced a PHP-JavaScript POS system, and built a React-Java customer resolution tool. I implemented SEO strategies and managed websites for Classic IAS Academy, Classic Infra Services, and Colluni Overseas Education, ensuring smooth operations, regular updates, and improved user experience.


                </p>
                <p className="text-white text-xl font-[Helvetica_NOw_Display] mt-5">
                Few of the websites I worked on:
                </p>
                <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-between mt-5">
                  <a href="https://classiciasacademy.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Classic IAS Academy</a>
                  <a href="https://classicinfra.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Classic Infra Services</a>
                  <a href="https://colluni.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Colluni Overseas Education</a>
                  </div>
              </div>
              <div className="carousel-item w-[100vw] mx-5 md:w-[55vw] h-full p-10">
               <div className="md:flex items-center justify-between"> 
                <h2 className="text-white text-2xl font-bold font-[Helvetica_NOw_Display]">Nettechnocrats It Services PVT. LTD.
                </h2>
                <h3 className="text-white text-xl font-[Helvetica_NOw_Display] font-bold" >
Nov 2023 - Mar 2025 
                </h3>
                </div>
                <h2 className="text-white text-xl font-bold my-3 font-[Helvetica_NOw_Display]">
                 FRONTEND DEVELOPER
                </h2>
                <p className="text-white text-xl font-[Helvetica_NOw_Display]">
                Developed responsive, high-performance web applications using modern frontend technologies, enhancing load speed by 30%. Translated complex UI/UX into scalable, pixel-perfect code with cross-browser and mobile compatibility. Built reusable components, reducing development time by 20%, and optimized performance using best practices.</p>
                <p className="text-white text-xl font-[Helvetica_NOw_Display] mt-5">
                Few of the websites I worked on:
                </p>
                <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-between mt-5">
                  <a href="https://spa2.de/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Spato</a>
                  <a href="https://www.beinguniquefurniture.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Being Unique</a>
                  <a href="https://www.nettechnocrats.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Nettechnocrats</a>
                  </div>
              </div>
              <div className="carousel-item w-[100vw] mx-5 md:w-[55vw] h-full p-10">
               <div className="md:flex items-center justify-between"> 
                <h2 className="text-white text-2xl font-bold font-[Helvetica_NOw_Display]">Nettechnocrats It Services PVT. LTD.
                </h2>
                <h3 className="text-white text-xl font-[Helvetica_NOw_Display] font-bold" >
Nov 2023 - Mar 2025 
                </h3>
                </div>
                <h2 className="text-white text-xl font-bold my-3 font-[Helvetica_NOw_Display]">
                 PROJECT MANAGER
                </h2>
                <p className="text-white text-xl font-[Helvetica_NOw_Display]">
                Managed multiple frontend projects using Jira, Microsoft Project, Asana, and Trello, ensuring 100% on-time delivery through clear timelines and task tracking. Facilitated client communication, requirement gathering, and documentation. Led sprint planning and stand-ups, enhancing team coordination and productivity by 25% while ensuring transparency and stakeholder satisfaction.</p>
                
              </div>
              <div className="carousel-item w-[100vw] mx-5 md:w-[55vw] h-full p-10 ">
                  <h1 className="text-white text-2xl font-bold flex items-center justify-center gap-5 font-[Helvetica_NOw_Display]">Processing  <div class="loader"></div></h1>
              </div>
            </div>
          </div>*/}

 <section class="time-line" data-aos="fade-up" data-aos-delay="300">
        <div class="container glass-card">
            <div class="content">
            <div className=""> 
                <h2 className="text-white text-2xl font-bold font-[Helvetica_NOw_Display]">
                  Wezen Education PVT. LTD.
                </h2>
                <h3 className="text-white text-xl font-[Helvetica_NOw_Display] font-bold" >
Apr 2022 - Nov 2023 
                </h3>
                </div>
                <h2 className="text-white text-xl font-bold my-3 font-[Helvetica_NOw_Display]">
                 FRONTEND WEB DEVELOPER
                </h2>
                <p className="text-white text-xl font-[Helvetica_NOw_Display]">
                As a Frontend Developer and Web Operations Specialist, I optimized website performance, enhanced a PHP-JavaScript POS system, and built a React-Java customer resolution tool. I implemented SEO strategies and managed websites for Classic IAS Academy, Classic Infra Services, and Colluni Overseas Education, ensuring smooth operations, regular updates, and improved user experience.


                </p>
                <p className="text-white text-xl font-[Helvetica_NOw_Display] mt-5">
                Few of the websites I worked on:
                </p>
                <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-between mt-5">
                  <a href="https://classiciasacademy.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">IAS Academy</a>
                  <a href="https://classicinfra.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Infra Services</a>
                  <a href="https://colluni.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank"> Colluni Overseas Education</a>
                  </div>
            </div>
        </div>
        <div class="container glass-card">
            <div class="content">
            <div className=""> 
                <h2 className="text-white text-2xl font-bold font-[Helvetica_NOw_Display]">Nettechnocrats It Services PVT. LTD.
                </h2>
                <h3 className="text-white text-xl font-[Helvetica_NOw_Display] font-bold" >
Nov 2023 - Mar 2025 
                </h3>
                </div>
                <h2 className="text-white text-xl font-bold my-3 font-[Helvetica_NOw_Display]">
                 FRONTEND DEVELOPER
                </h2>
                <p className="text-white text-xl font-[Helvetica_NOw_Display]">
                Developed responsive, high-performance web applications using modern frontend technologies, enhancing load speed by 30%. Translated complex UI/UX into scalable, pixel-perfect code with cross-browser and mobile compatibility. Built reusable components, reducing development time by 20%, and optimized performance using best practices.</p>
                <p className="text-white text-xl font-[Helvetica_NOw_Display] mt-5">
                Few of the websites I worked on:
                </p>
                <div className="flex flex-col md:flex-row md:flex-wrap items-center justify-between mt-5">
                  <a href="https://spa2.de/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Spato</a>
                  <a href="https://www.beinguniquefurniture.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Being Unique</a>
                  <a href="https://www.nettechnocrats.com/" className="text-yellow-500 mt-2 md:mt-0 text-xl font-[Helvetica_NOw_Display] font-bold" target="_blank">Nettechnocrats</a>
                  </div>
            </div>
        </div>
        <div class="container glass-card">
            <div class="content">
            <div className=""> 
                <h2 className="text-white text-2xl font-bold font-[Helvetica_NOw_Display]">Nettechnocrats It Services PVT. LTD.
                </h2>
                <h3 className="text-white text-xl font-[Helvetica_NOw_Display] font-bold" >
Nov 2023 - Mar 2025 
                </h3>
                </div>
                <h2 className="text-white text-xl font-bold my-3 font-[Helvetica_NOw_Display]">
                 PROJECT MANAGER
                </h2>
                <p className="text-white text-xl font-[Helvetica_NOw_Display]">
                Managed multiple frontend projects using Jira, Microsoft Project, Asana, and Trello, ensuring 100% on-time delivery through clear timelines and task tracking. Facilitated client communication, requirement gathering, and documentation. Led sprint planning and stand-ups, enhancing team coordination and productivity by 25% while ensuring transparency and stakeholder satisfaction.</p>
            </div>
        </div>
      
    </section>

          <div class="social">
  <h2 className="text-white text-6xl font-bold md:ml-10 pb-10 text-center">Technical Skills</h2>
		<ul class="social__media">
			<li>
				<span href="#">
					<i class="icon ion-logo-html5"></i>
				</span>
			</li>
			<li>
				<span href="#">
					<i class="icon ion-logo-css3"></i>
				</span>
			</li>
			<li>
				<span href="#">
					<i class="fab fa-bootstrap"></i>
				</span>
			</li>
			<li>
				<span href="#">
        <iconify-icon icon="simple-icons:tailwindcss" width="40"></iconify-icon>

				</span>
			</li>
			<li>
				<span href="#">
					<i class="icon ion-logo-nodejs"></i>
				</span>
			</li>
			<li>
				<span href="#">
					<i class="icon ion-logo-npm"></i>
				</span>
			</li>
      <li>
				<span href="#">
					<i class="icon ion-logo-sass"></i>
				</span>
			</li>
      <li>
				<span href="#">
        <i class="fab fa-react"></i>
				</span>
			</li>
      <li>
				<span href="#">
        <i class="icon ion-logo-github"></i>
				</span>	
			</li>
		</ul>
</div>

          

          <div className="accordion-container mx-auto p-4 max-w-4xl">
            <h1 className="text-white text-6xl font-bold md:ml-10 pb-10 text-center">Frequently Asked Questions</h1>
            <div className="space-y-4">
              {/* Accordion Item 1 */}
              <div className="border border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(0)}
                  className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors duration-200 flex justify-between items-center"
                >
                  <span className="text-white text-xl font-bold font-[Helvetica_NOw_Display]">What technologies do you specialize in?</span>
                  <i className={`ri-arrow-down-s-line text-white text-2xl transition-transform duration-300 ${activeAccordion === 0 ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeAccordion === 0 ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="p-6 bg-gray-900">
                    <p className="text-white text-lg font-[Helvetica_NOw_Display]">
                    I specialize in frontend development using HTML, CSS, JavaScript, React.js, Tailwind CSS, and Next.js. I'm passionate about creating responsive, high-performance web applications.
                    </p>
                  </div>
                </div>
              </div>

              {/* Accordion Item 2 */}
              <div className="border border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(1)}
                  className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors duration-200 flex justify-between items-center"
                >
                  <span className="text-white text-xl font-bold font-[Helvetica_NOw_Display]">Can you build responsive websites for all devices?</span>
                  <i className={`ri-arrow-down-s-line text-white text-2xl transition-transform duration-300 ${activeAccordion === 1 ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeAccordion === 1 ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="p-6 bg-gray-900">
                    <p className="text-white text-lg font-[Helvetica_NOw_Display]">
                    Yes, I ensure that all websites I develop are fully responsive and optimized for desktops, tablets, and mobile devices using modern CSS frameworks like Tailwind CSS and responsive design principles.
                    </p>
                  </div>
                </div>
              </div>

              {/* Accordion Item 3 */}
              <div className="border border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(2)}
                  className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors duration-200 flex justify-between items-center"
                >
                  <span className="text-white text-xl font-bold font-[Helvetica_NOw_Display]">Do you have experience with React.js and Next.js?</span>
                  <i className={`ri-arrow-down-s-line text-white text-2xl transition-transform duration-300 ${activeAccordion === 2 ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeAccordion === 2 ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="p-6 bg-gray-900">
                    <p className="text-white text-lg font-[Helvetica_NOw_Display]">
                    Absolutely. I have hands-on experience building dynamic single-page applications with React.js and server-side rendered apps using Next.js for better SEO and performance.
                    </p>
                  </div>
                </div>
              </div>
               {/* Accordion Item 4 */}
              <div className="border border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(3)}
                  className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors duration-200 flex justify-between items-center"
                >
                  <span className="text-white text-xl font-bold font-[Helvetica_NOw_Display]">Are your projects SEO-friendly and fast-loading?</span>
                  <i className={`ri-arrow-down-s-line text-white text-2xl transition-transform duration-300 ${activeAccordion === 3 ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeAccordion === 3 ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="p-6 bg-gray-900">
                    <p className="text-white text-lg font-[Helvetica_NOw_Display]">
                    Yes. I focus on writing clean code and optimizing performance for fast load times and better SEO, especially with frameworks like Next.js that support server-side rendering.
                    </p>
                  </div>
                </div>
              </div>
               {/* Accordion Item 5 */}
              <div className="border border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(4)}
                  className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors duration-200 flex justify-between items-center"
                >
                  <span className="text-white text-xl font-bold font-[Helvetica_NOw_Display]">Do you write reusable and scalable components?</span>
                  <i className={`ri-arrow-down-s-line text-white text-2xl transition-transform duration-300 ${activeAccordion === 4 ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeAccordion === 4 ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="p-6 bg-gray-900">
                    <p className="text-white text-lg font-[Helvetica_NOw_Display]">
                    Yes. Writing clean, modular, and reusable components is a key part of my workflow to ensure scalability and maintainability.
                    </p>
                  </div>
                </div>
              </div>
               {/* Accordion Item 6 */}
              <div className="border border-gray-700 rounded-lg overflow-hidden">
                <button
                  onClick={() => toggleAccordion(5)}
                  className="w-full px-6 py-4 text-left bg-gray-800 hover:bg-gray-700 transition-colors duration-200 flex justify-between items-center"
                >
                  <span className="text-white text-xl font-bold font-[Helvetica_NOw_Display]">Can you work with version control tools like Git?</span>
                  <i className={`ri-arrow-down-s-line text-white text-2xl transition-transform duration-300 ${activeAccordion === 5 ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`overflow-hidden transition-all duration-300 ease-in-out ${activeAccordion === 5 ? 'max-h-[500px]' : 'max-h-0'}`}>
                  <div className="p-6 bg-gray-900">
                    <p className="text-white text-lg font-[Helvetica_NOw_Display]">
                    Yes. I use Git and platforms like GitHub for version control, team collaboration, and project deployment.
                    </p>
                  </div>
                </div>
              </div>


            </div>
          </div>

<div className="contact-me w-full h-full bg-black my-20">
  <h1 className="text-white text-6xl font-bold md:ml-10 pb-10 text-center">Contact Me</h1>

  <div className="flex flex-col md:flex-row items-center justify-around gap-5 py-20 px-10">
  <a href="tel:+919818248202" className="inline-block">
      <BsFillTelephoneFill className="text-white text-6xl" />
    </a> 
    <a href="mailto:sumitpal2002@gmail.com" className="inline-block">
      <BsFillEnvelopeFill className="text-white text-6xl" />
    </a>
    <a href="https://www.linkedin.com/in/sumit-pal-darksitecoder/" className="inline-block">
      <BsLinkedin className="text-white text-6xl" />
    </a>
    <a href="https://github.com/darksitecoder" className="inline-block">
      <BsGithub className="text-white text-6xl" />
    </a>
    <a href="https://www.instagram.com/codeobsessed/" className="inline-block">
      <BsInstagram className="text-white text-6xl" />
    </a>


  </div>
</div>

        </div>
        
      )}
    </>
  );
}

export default App;
