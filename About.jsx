import React, { useEffect } from "react";
import './About.css';
import AOS from "aos";
import "aos/dist/aos.css";

const About=()=> {
   useEffect(() => {
      AOS.init({
        duration: 1000,
        once: true,
      });
    }, []);
return(
     
<body className="body2 ">
<div className="con1">
    <div className="con2">
   <h1  data-aos="fade-up-right">About us</h1>
</div>
</div>

<div className="con3">
       <h3 data-aos="fade-left">About me </h3>
       <p data-aos="fade-right" >Hi I'm M.d Nasrif Ansari,a web developer and designer specializing in<br></br>
         creating visually engaging, user-friendly websites. My expertise<br/>
         blends innovative design with robust functionality to bring your 
         digital ideas to  life.</p>
             <i class="fa-brands fa-facebook i"></i>
         <i class="fa-brands fa-instagram i"></i>
         <i class="fa-brands fa-linkedin i"></i>
         <i class="fa-brands fa-github i"></i>
         <h3 className="he" data-aos="fade-down" > Made with by Nasrif ansari.</h3>


</div>

   

</body>
);
};
export default About;