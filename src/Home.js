import React from 'react'
import './Home.css'
import bannerImage from './Banner.jpg'
import Product from './Product'
import heaterImage from './Heater.jpg'
import juiceImage from './Juice.jpg'
import coffeeImage from './Coffee.jpg'
import airfryerImage from './Airfryer.jpg'
import legoImage from './Lego.jpg'
import shaveImage from './Shave.jpg'

function Home() {
  return (
    <div className='home'>
       <div className='home_container'>
          <img className='home_image' src={bannerImage} alt="" />

          <div className='home_row'>
            <Product
            id="123456"
            title="ALVA 3 Panel Luxurious Infrared Radiant Indoor Gas Heater | LPGSA Certified | 12 Month Warranty"
            image={heaterImage}
            price={1020}
            rating={5} 
            />

            <Product
            id="789012"
            title="Bosch MCP3500N Citrus Juicer High Juice Capacity Removable Juice Container White/Summer, 25W,White, 0.8 Litre"
            image={juiceImage}
            price={335}
            rating={5}
            />
          </div>

          <div className='home_row'>
            <Product
            id="345678"
            title="Swan SK22110GRYN Nordic 1100W 15-Bar Espresso Coffee Maker, Slate Grey"
            image={coffeeImage}
            price={1850}
            rating={4}
            />

            <Product
            id="901234"
            title="TradeKite Air Fryer Silicone Pot, 8Inch Thick Reusable Liners, Square Baking Basket/Pan for Air fryer"
            image={airfryerImage}
            price={54}
            rating={4}
            />

            <Product
            id="567890"
            title="Philips 5000 Series Compact Facial Hair Remover, Lychee Pink"
            image={shaveImage}
            price={330}
            rating={5}
            />
          </div>

          <div className='home_row'>
            <Product
            id="112233"
            title="LEGO Minecraft The Warden Encounter - Building Toy with Silent Ranger Minifigure and Posable Mob Figure - TNT Function for Rockfall - Collectible Gift for 7+ Year Old Boys & Gaming Fans - 21274"
            image={legoImage}
            price={323}
            rating={5}
            />
          </div>
       </div>

    </div>
  )
}

export default Home