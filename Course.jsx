import React,{useEffect} from "react";
import "./Course.css";
import AOS from "aos";
import "aos/dist/aos.css";



const Course=()=> {
      useEffect(() => {
        AOS.init({
          duration: 1000,
          once: true,
        });
      }, []);
    return(
     
   <div className="Body5">

       
     <div className="ca1">
        
           <div className="car1" data-aos="fade-up-right">
            <i className="fa-regular fa-file-code  i" ></i>
             <h3>Web development</h3>
              <p>
                Offering expert web development services to
                create custom, scalable websites with seamless
                functionality and modern design.</p>
           </div>
    
    
         <div className="car2" data-aos="fade-down">
    
            <i className="fa-solid fa-pen-ruler i" ></i>
              <h3>Ui & UX design</h3>
              <p>
                Delivering exceptional Ui/Ux design services to
                enhance user experience and drive engagement
                with intuitive interfaces.
              </p>
         </div>
    
    
         <div className="car3" data-aos="fade-left">
             <i className="fa-solid fa-tv i"></i>
              <h3>Web design</h3>
              <p>
                Offering tailored web design services to craft
                visually stunning, user-friendly websites that
                enhance your brand's presence.
              </p>
         </div>
    
    
         </div>
    

    
      



    </div>



    );
};
     


export default Course;