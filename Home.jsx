import React, { useEffect } from "react";
import "./Home.css";
import Navi1 from "./Images/Navi1.jpg";
import Navi2 from "./Images/Navi2.jpg";
import Navi3 from "./Images/Navi3.jpg";
import AOS from "aos";
import "aos/dist/aos.css";

const Home = () => {
    useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);
  return (

    <div className="Body1">

<div className="M" >
  <div className="contant  " >
       <h1 className="h" data-aos="fade-down-right"> Hellow I'm Full stack Web developer</h1>
       <p data-aos="fade-right"> HI I am M.d Nasrif ansari ,a Passionate web developer based in Indian.<br/>
         Welcome to my protfolio.</p>
      <button  className="btn btn-outline-dark" data-aos="fade-down-right"> VIEW MY Protfolio</button>
     </div>
     </div>

     



     <div className="contant2">
        <div className="header">
        <h2> WHAT I WILL DO FOR YOU </h2>
        <h1> SERVICE</h1>
        <p> Explore our diverse range of courses designed to enhance your learning experience.</p>
         
        </div>
     </div>

     <div className="cards">
       <div className="card1" data-aos="fade-up-right">
        <i className="fa-regular fa-file-code  i" ></i>
         <h3>Web development</h3>
          <p>
            Offering expert web development services to
            create custom, scalable websites with seamless
            functionality and modern design.</p>
       </div>


     <div className="card2" data-aos="fade-down">

        <i className="fa-solid fa-pen-ruler i" ></i>
          <h3>Ui & UX design</h3>
          <p>
            Delivering exceptional Ui/Ux design services to
            enhance user experience and drive engagement
            with intuitive interfaces.
          </p>
     </div>


     <div className="card3" data-aos="fade-left">
         <i className="fa-solid fa-tv i"></i>
          <h3>Web design</h3>
          <p>
            Offering tailored web design services to craft
            visually stunning, user-friendly websites that
            enhance your brand's presence.
          </p>
     </div>


     </div>

     <div className="contant3">
      <div className="header"> <h1 > RECENT BLOG </h1>
                                 <p>Immerse yourself in a world of exceptional amenities and services</p> </div>

     </div>

     <div className="cards">

      <div className="cards-container">
  <div className="card" data-aos="fade-up-right">
    <img src={Navi1} alt="Navi1" className="img1" />
    <div className="con">
      <h1 className="h1"> Programming Perspectives</h1>
      <p>Programming Perspectives Provides<br/>
       expert tutorials and insight to elevate<br/>
        coding skills and keep up with tech<br/>
         treds.</p>

    </div>
  </div>

  <div className="card"  data-aos="fade-down">
    <img src={Navi2} alt="Navi2" className="img1" />
    <h1 className="h1"> Web Development & Ai
    </h1>
    <p> Web development & Ai explores<br/>
     treds, tutorials, and innovations in<br/>
      web tech and artificial intelligence for <br/>
       developer.</p>
  </div>

  <div className="card" data-aos="fade-left">
    <img src={Navi3} alt="Navi3" className="img1" />
    <h1 className="h1"> Design Patterns & Principles.</h1>
    <p> Explore essential design patterns and <br/>
     Principles to enhance code quality,<br/>
      maintainability, and scalability <br/>
       effectively.</p>
  </div>
</div>
       
     </div>
      

      <div className="contant4">
  <div className="Imag">
   <h1 data-aos="fade-right" >You will take this advantages.<br/>
    Join our online courses any where.</h1>
    <button className="btn btn-dark"  data-aos="fade-left"> Contact us</button>
  </div>

</div>

<footer className="footer">
   <div className="main1">

                 <h1 className="text-dark"> Contact</h1>
        <h5 className="text-dark">Do you have fancy saying hi to me or you want to get started with <br></br>
        your project and you need my hellp? feel free to contact me.</h5>
      <p className="text-dark">@Nasrif_ansari786 <br/><br/>
         <i class="fa-brands fa-facebook i"></i>
         <i class="fa-brands fa-instagram i"></i>
         <i class="fa-brands fa-linkedin i"></i>
         <i class="fa-brands fa-github i"></i></p>
      
      <button className="btn btn-outline-dark">HIRE ME</button>


    </div>
</footer>
    </div>




  );
};

export default Home;