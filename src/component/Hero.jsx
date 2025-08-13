import flipcard from '../assets/images/flipkart.png'; 
import amazon from '../assets/images/amazon.png'; 
import shoes from '../assets/images/shoe_image.png'; 
const Hero = () =>{

    return <main className="hero">
                <div className="hero-section">
                            <h1>YOUR FEET 
                                    DESERVE
                                    THE BEST</h1>
                        <p>YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.</p>
                
                        <div className="hero-btn">
                            <button>Shop Now</button>
                            <button className='btn2'>Category</button>
                        </div>


                            <div className="shop">
                                <p>Also Available On</p>
                            </div>

                               <div className="brand">
                    <img src={flipcard} alt='flipcard'/>
                     <img src={amazon} alt='amazon'/>

                </div>
                </div>

             
                
                
                
                <div className="hero-img">
                <img src={shoes}/>
                </div>
    </main>;
 
    
};

export default Hero;