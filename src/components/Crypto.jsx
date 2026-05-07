import { Container } from "@mui/material"
import EastIcon from '@mui/icons-material/East';
import WestIcon from '@mui/icons-material/West';
function Crypto() {
return (
<div className="section" >
    <div className="title" >
        <h1>Crypto Market Making</h1>
        <p>We are a global crypto liquidity provider and algorithmic market maker. We trade digital assets listed on Centralized Exchanges in over 15 countries worldwide.</p>
    </div>
   <div className="bg-blob"></div>
    <div className="textback" >
       <div className="box_one">
         <div className="text">
        <h1>Market Making for Crypto Projects</h1>
        <h2>Accelerate your token’s journey by boosting its liquidity</h2>
        <p>We invest in building long-term, sustainable relationships and support our projects in their growth journey with our services, industry expertise and network.</p>
        <button className="more">Learn more <span className="icon"><EastIcon/></span></button>
        </div>

        <div className="img">
            <img src={"/img/div.png"} alt="" />
        </div>
       </div>
            <div>
      <div className="box_two">
          <div className="img">
            <img src={"/img/div2.png"} alt="" />
        </div>
        <div className="text">
        <h1>Market Making for Crypto Exchanges</h1>
        <h2>Attract more traders and projects with deep order books & liquidity</h2>
        <p>Our world-class market making services are proven to help local and emerging exchanges win traders and gain market-leading positions of up to 90% market dominance.</p>
        <button className="more">Learn more <span className="icon"><EastIcon/></span></button>
        </div>
      </div>
    </div>
    </div>


    <div className="Our-Partners">
        <img className="near1" src={'/img/near1.png'} alt="" />
        <img className="near2" src={'/img/near2.png'} alt="" />
        <img className="near3" src={'/img/near3.png'} alt="" />
        <h1>Our Partners <br />& Friends</h1>
        <div className="img">
            <img src={'/img/div3.png'} alt="" />
        </div>
    </div>
    <div className="company">
        <h1 className="title">We are in a good company</h1>
        <p className="details">Our partnerships have delivered great value to our projects and we’re happy to share some of their feedback below</p>
        <div className="icons">
        <div className="circle">
            <img src={'/img/arrow_left.png'} alt="" />
        </div>
        <div className="circle">
            <img src={'/img/arrow_right.png'} alt="" />
        </div>
        </div>  
        <p className="slice">Since 2019, Gravity team has been an astounding market maker for Bitkub. They have proven themselves to be one of the most consistent, committed and driven market makers on our exchange. Gravity Team has contributed high-quality volume and has proven to be very reliable and trustworthy partner. We strongly advocate Gravity Team as they have been an indispensable part of our market-making team.</p>
        <p className="end">Atthakrit Chimplapibul</p>
        <div className="end_logo">  
            <p>Co-founder & CEO of Bitkub</p>
            <img src={'/img/div4.png'} alt="" />
        </div>
    </div>
    <div className="Team">
        <div className="background">
            <h1 >Join <br />
        Gravity Team</h1>
        </div>
        <div  className="details">
            <p>Join our community of innovators, problem solvers and owners who apply scientific discovery techniques to make crypto markets a better place for everyone.</p>
            <p>As we emphasize it in our name – Gravity Team, we are a team. A team of bright, talented people, each masters of their specialty, curious about the world and eager to solve the new exciting cryptocurrency market problems, build cool stuff and have fun whilst doing so!</p>
            <button>Learn more about working with us <span><EastIcon/></span></button>
        </div>
    </div>
    <div className="contact">
        <h1>Contact Us</h1>
        <p>We are always open to discuss new value-adding partnerships. Do reach out if you are an exchange or a project looking for liquidity; an algorithmic trader or a software developer looking to improve the markets with us or just have a great idea you can’t wait to share with us!</p>
        <div>
 
        </div> 
        <button className="btns">Get In Touch</button>
        
    </div>
</div>
)
}

export default Crypto