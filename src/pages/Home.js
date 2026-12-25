import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import React from 'react';
import a1 from "./images/about.jpg";
import a2 from "./images/call-to-action.jpg";
import a3 from "./images/carousel-1.jpg";
import a4 from "./images/carousel-2.jpg";
import a5 from "./images/header.jpg";
import a6 from "./images/icon-apartment.png";
import a7 from "./images/icon-building.png";
import a8 from "./images/icon-condominium.png";
import a9 from "./images/icon-deal.png";
import a10 from "./images/icon-house.png";
import b1 from "./images/icon-housing.png";
import b2 from "./images/icon-luxury.png";
import b3 from "./images/icon-neighborhood.png";
import b4 from "./images/icon-search.png";
import b5 from "./images/icon-villa.png";
import b6 from "./images/property-1.jpg";
import b7 from "./images/property-2.jpg";
import b8 from "./images/property-3.jpg";
import b9 from "./images/property-4.jpg";
import b10 from "./images/property-5.jpg";
import c1 from "./images/property-6.jpg";
import c2 from "./images/team-1.jpg";
import c3 from "./images/team-2.jpg";
import c4 from "./images/team-3.jpg";
import c5 from "./images/team-4.jpg";
import c6 from "./images/testimonial-1.jpg";
import c7 from "./images/testimonial-2.jpg";
import c8 from "./images/testimonial-3.jpg";
import c9 from "./images/testimonial-4.jpg";
import c10 from "./images/Teal Geometric Frame Overlay.png";
import d1 from "./images/facebook.png";
import d2 from "./images/twitter.png";
import d3 from "./images/instagram.png";
import "./Home.css";
import { Button } from 'bootstrap/dist/js/bootstrap.bundle.min.js';
const Home = ()=>{
    return(
        // <nav>
        //     <img src={a9}/>
        //     <h2>Makaan</h2>
        //     <a>HOME</a>
        //     <a>ABOUT</a>
        //     <a>PROPERTY</a>
        //     <a>PAGES</a>
        //     <a>CONTACT</a>
        //     <button>ADD PROBERTY</button>
        // </nav>
      <>
        <img class='home' src={a3}/>
        <img class='home' src={a4}/>
        <nav class="navbar navbar-expand-lg custom-navbar">
          <img src={a9}
          class="img-fluid"
          />
          <a class="navbar-brand" href='#'>
            <i class="bi bi-house-heart">Makaan</i>
          </a>
          <button className="navbar-toggler" type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          >
            ☰
          </button>
          <div class="collapse navbar-collapse" id='navbarMenu'>
            <ul class="navbar-nav ms-auto align-items-lg-center">
              <li class="nav-item">
                <a class="nav-link active main" href='#'>HOME</a>
              </li>
              <li class="nav-item">
                <a class="nav-link " href='#'>ABOUT</a>
              </li>
              <li class="nav-item dropdown">
                <a class="nav-link dropdown-toggle" href='#' role='button'
                data-bs-toggle="dropdown">PROBERTY</a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href='#'>Property List</a></li>
                  <li><a class="dropdown-item" href='#'>Property Type</a></li>
                  <li><a class="dropdown-item" href='#'>property Agent</a></li>
                </ul>
              </li>
              <li class="nav-item dropdown">
                <a class='nav-link dropdown-toggle' href='#' role='button'
                data-bs-toggle="dropdown">PAGES</a>
                <ul class="dropdown-menu">
                  <li><a class="dropdown-item" href='#'>testimonial</a></li>
                  <li><a class="dropdown-item" href='#'>404 page</a></li>
                </ul>
              </li>
              <li class="nav-item">
                <a class="nav-link " href='#'>CONTACT</a>
              </li>
              <li class="nav-item ms-lg-4">
              <a class="btn add-btn" href='#'>
                Add Property
              </a>
              </li>
            </ul>
          </div>
        </nav>
        <div class="intro">
        <h1>Find A <span>Perfect Home </span><br/>To Live With Our
        <br/>Family</h1>
        </div>
        <div class="para">
          <p>Vero elitr justo clita lorem. Ipsum dolor at sed stet sit diam no. Kasd rebum <br/>
          ipsum et diam justo clita et kasd rebum sea elitr.
        </p>
        </div>
        <button class="btn-2">Get Started</button>
        {/* ////second page/////// */}
        <div class="give">
          <input type='text' placeholder='Search Keyword'/>
          <select class="proberty"> 
             <option>property Type</option>
            <option>property Type 1</option>
            <option>property Type 2</option>
            <option>property Type 3</option>
          </select>
          <select class="location"> 
            <option>location </option>
            <option>location 1</option>
            <option>location 2</option>
          </select>
          <button type='button' class="search">Search</button>
        </div>
        {/* ///////////// Third page ///////////// */}
         <div class="type">
          <h2>Property Types</h2>
          <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd
            <br/> vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.
          </p>
         </div>
         {/* ////// Grid ////////// */}
          <div class="grid">
            <div class="one">
            <img src={a6}/>
            <h5>Apartment</h5> 
            <p>123 proberties</p>
            </div>
            <div class="two">
              <img src={b5}/>
            <h5>Villa</h5> 
            <p>123 proberties</p>
            </div>
            <div class="three">
              <img src={a10}/>
            <h5>Home</h5> 
            <p>123 proberties</p>
            </div>
            <div class="four">
              <img src={b1}/>
            <h5>Office</h5> 
            <p>123 proberties</p>
            </div>
            <div class="five">
               <img src={a7}/>
            <h5>Building</h5> 
            <p>123 proberties</p>
            </div>
            <div class="six">
               <img src={b3}/>
            <h5>Townhouse</h5> 
            <p>123 proberties</p>
            </div>
            <div class="seven">
               <img src={a8}/>
            <h5>Shop</h5> 
            <p>123 proberties</p>
            </div>
            <div class="eight">
               <img src={b2}/>
            <h5>Garage</h5> 
            <p>123 proberties</p>
            </div>
          </div>
          {/* /////////////// fourth page///////////////////// */}

          <div class="shape">
            <img src={c10}/>
          </div>
          <div class="center">
            <img src={b8}/>
          </div>
          <div class="right">
            <h1>
              #Place To Find The <br/>Perfect proberty
            </h1>
            <p>Tempor erat elitr rebum at clita. Diam dolor diam ipsum sit. Aliqu diam <br/>
             amet diam et eos. Clita erat ipsum et lorem et sit, sed stet lorem sit clita
             <br/>
              duo justo magna dolore erat amet</p>
              <p><span>✔</span>Tempor erat elitr rebum at clita</p>
              <p><span>✔</span>Aliqu diam amet diam et eos</p>
              <p><span>✔</span>Clita duo justo magna dolore erat amet</p>
              <button>Read More</button>
          </div>
          {/*------------ fifth page ------------------------*/}
          <div class="estate">
            <h1>Property Listing</h1>
            <p>Eirmod sed ipsum dolor sit rebum labore magna erat. 
              Tempor ut dolore<br/> lorem kasd vero ipsum sit eirmod sit diam justo sed rebum.</p>
              <div class="menu">
              <button class="Featured">Featured</button>
              <button class="btn-5"> For Sell</button>
              <button class="btn-6"> For Rent</button>
              </div>
              <div class='details'>
              <div class='apt'>
                <img src={b6}/>
                <button>For Sale</button>
                <p class='title'>Apartment</p>
                <p class='price'>$12,345</p>
                <h5>Golden urban House For Sell</h5>
                <p>123 Street, New York, USA</p>
                <div class="square">
                <p>1000 Sqft</p>
                <p>3 Bed</p>
                <p>2 Bath</p>
                </div>
              </div>

              <div class='apt'>
                <img src={b7}/>
                <button>For Rent</button>
                <p class='title'>Villat</p>
                <p class='price'>$12,345</p>
                <h5>Golden urban House For Sell</h5>
                <p>123 Street, New York, USA</p>
                <div class="square">
                <p>1000 Sqft</p>
                <p>3 Bed</p>
                <p>2 Bath</p>
                </div>
              </div>

              <div class='apt'>
                <img src={b8}/>
                <button>For Sale</button>
                <p class='title'>Office</p>
                <p class='price'>$12,345</p>
                <h5>Golden urban House For Sell</h5>
                <p>123 Street, New York, USA</p>
                <div class="square">
                <p>1000 Sqft</p>
                <p>3 Bed</p>
                <p>2 Bath</p>
                </div>
              </div>

              <div class='apt'>
                <img src={b9}/>
                <button>For Rent</button>
                <p class='title'>Building</p>
                <p class='price'>$12,345</p>
                <h5>Golden urban House For Sell</h5>
                <p>123 Street, New York, USA</p>
                <div class="square">
                <p>1000 Sqft</p>
                <p>3 Bed</p>
                <p>2 Bath</p>
                </div>
              </div>

              <div class='apt'>
                <img src={b10}/>
                <button>For Sale</button>
                <p class='title'>Home</p>
                <p class='price'>$12,345</p>
                <h5>Golden urban House For Sell</h5>
                <p>123 Street, New York, USA</p>
                <div class="square">
                <p>1000 Sqft</p>
                <p>3 Bed</p>
                <p>2 Bath</p>
                </div>
              </div>

              <div class='apt'>
                <img src={c1}/>
                <button>For Sale</button>
                <p class='title'>Apartment</p>
                <p class='price'>$12,345</p>
                <h5>Golden urban House For Sell</h5>
                <p>123 Street, New York, USA</p>
                <div class="square">
                <p>1000 Sqft</p>
                <p>3 Bed</p>
                <p>2 Bath</p>
                </div>
              </div>

              <button class="browser">Browse More Property</button>

              </div>
              <div class='agent'>
                <img src={a2}/>
                <div class='contact'>
                <h1>Contact With Our <br/>Certified Agent</h1>
                <p>Eirmod sed ipsum dolor sit rebum magna erat. Tempor lorem kasd
                  <br/>vero ipsum sit sit diam justo sed vero dolor duo.
                </p>
                <div class='agentcall'>
                <button>Make A Call</button>
                <button class='get'>Get Appointment</button>
                </div>
                </div>
              </div>

            {/* ////////////////////////////////////////////// */}
            <div class='proberty'>
              <h1>Property Agents</h1>
              <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd
                <br/>vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.
              </p>
            </div>
            <div class="persons">
              <div class='p1'>
               <img src={c2}/>
              </div>
              <div class='icon1'>
              <img src={d1}/>
              <img src={d2}/>
              <img src={d3}/>
              </div>
              <div class='name'>
              <h2>SREYA</h2>
              <p>Destination</p>
              </div>

              <div class='p2'>
               <img src={c3}/>
              </div>
              <div class='icon1'>
              <img src={d1}/>
              <img src={d2}/>
              <img src={d3}/>
              </div>
              <div class='name'>
              <h2>HAJUL</h2>
              <p>Destination</p>
              </div>

              <div class='p3'>
               <img src={c4}/>
              </div>
              <div class='icon1'>
              <img src={d1}/>
              <img src={d2}/>
              <img src={d3}/>
              </div>
              <div class='name'>
              <h2>THIYA</h2>
              <p>Destination</p>
              </div>

              <div class='p4'>
               <img src={c5}/>
              </div>
              <div class='icon1'>
              <img src={d1}/>
              <img src={d2}/>
              <img src={d3}/>
              </div>
              <div class='name'>
              <h2>AJAY</h2>
              <p>Destination</p>
              </div>
            </div>
            
          </div>
          {/* ///////////////////////////////////////////// */}
          <div class='say'>
            <h1>Our Clients Say!</h1>
            <p>Eirmod sed ipsum dolor sit rebum labore magna erat. Tempor ut dolore lorem kasd
              <br/>
              vero ipsum sit eirmod sit. Ipsum diam justo sed rebum vero dolor duo.
            </p>
            </div>

            <div class='comment'>
            <div class='cmd1'>
            <p>Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet
              <br/>
              est kasd kasd erat eos
            </p>
            <img src={c6}/>
            <div class='claint'>
              <h5>Claint Name</h5>
              <p>Profession</p>
            </div>
            </div>

            <div class='cmd1'>
            <p>Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet
              <br/>
              est kasd kasd erat eos
            </p>
            <img src={c9}/>
            <div class='claint'>
              <h5>Claint Name</h5>
              <p>Profession</p>
            </div>
            </div>

            <div class='cmd1'>
            <p>Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet
              <br/>
              est kasd kasd erat eos
            </p>
            <img src={c7}/>
            <div class='claint'>
              <h5>Claint Name</h5>
              <p>Profession</p>
            </div>
            </div>

            <div class='cmd1'>
            <p>Tempor stet labore dolor clita stet diam amet ipsum dolor duo ipsum rebum stet dolor amet diam stet. Est stet ea lorem amet
              <br/>
              est kasd kasd erat eos
            </p>
            <img src={c8}/>
            <div class='claint'>
              <h5>Claint Name</h5>
              <p>Profession</p>
            </div>
            </div>

            </div>
            {/* /////////////////////////////////////////////////  FOOTER /////////////////////////////////////////////////////////////// */}
            <footer>
              <div class='address'>
                <h5>Get In Touch</h5>
                <p>123 Street, New York, USA</p>
                <p>+012 345 67890</p>
                <p>info@example.com</p>
              </div>

              <div class='link'>
                <h5>Quick Links</h5>
              <a href='#'>&gt; about Us</a> <br/>
              <a href='#'>&gt; Contact Us</a> <br/>
              <a href='#'>&gt; Our Services</a> <br/>
              <a href='#'>&gt; Privacy Policy</a> <br/>
              <a href='#'>&gt; Terms & Conditions</a>
              </div>

              <div class='galery'>
                <h5>Photo Gallery</h5>
              <img src={b6}/>
              <img src={b7}/>
              <img src={b8}/>
              <br/>
              <img src={b9}/>
              <img src={b10}/>
              <img src={c1}/>
              </div>
              <div class='news'>
                <h5>Newsletter</h5>
                <p>Dolor amet sit justo amet elitr <br/>
                clita ipsum elitr est.</p>
                <div class='mail'>
                <input type='email' placeholder='your Email'/>
                <button>SignUp</button>
                </div>
              </div>
              <hr/>
              
            </footer>
            
            <nav>
              <hr/>
            <div class='about'>
                <p>©<a href='#'>Muhan Real Estate</a>, All Right Reserved. Designed By <a href='#'>Html Codex</a></p>
              </div>
              <div class="last">
                <a href='#'>Home   |</a>
                <a href='#'>Cookies   |</a>
                <a href='#'>Help  |</a>
                <a href='#'> FQAs  |</a>
              </div>
              </nav>
         </>  
      )


}
export default Home;