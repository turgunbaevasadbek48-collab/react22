import './Banner.css';
import get2 from '../../assets/get2.png';
import get3 from '../../assets/get3.png';
import get4 from '../../assets/get4.png';
import get5 from '../../assets/get5.png';
import get6 from '../../assets/get6.png';
import get7 from '../../assets/get7.png';
import get8 from '../../assets/get8.png';
import get9 from '../../assets/get9.png';
import React, { useEffect, useState } from "react";

const Banner = ({ banner_link, banner_link2, }) => {
  const [data, setData] = useState([])
  useEffect(() => {
    fetch("https://dummyjson.com/recipes")
    .then((res) => res.json())
    .then((data) => setData(data.recipes))
  },[])
  return (
    <div className='banner'>
      <div className='div1'>
        <input type="text" placeholder='🔍  Search products, voucher, price...'/>
        <img src={get2} alt="" />
      </div>
      <div className='div2'>
        <div className='div2-1'>
          <div className='div2-1-1'></div>
          <div className='div2-1-2'>
            <div className='div2-1-2_1'>
              <h2>Category</h2>
              <p>View All</p>
            </div>
            <ul>
              <li>
                <img src={get3} />
                <p>Bakery</p>
              </li>
              <li>
                <img src={get4} />
                <p>Burger</p>
              </li>
              <li>
                <img src={get5} />
                <p>Coffee</p>
              </li>
              <li>
                <img src={get6} />
                <p>Chicken</p>
              </li>
              <li>
                <img src={get7} />
                <p>Pizza</p>
              </li>
              <li>
                <img src={get8} />
                <p>Seafood</p>
              </li>
            </ul>
          </div>
          <div className='div2-1-3'>
            <div className='div2-1-3_1'>
              <h2>Explore Popular Dishes</h2>
              <a>View all</a>
            </div>
            <ul className='div2-1-3_2'>
              <li>
                <p className='div2-1-3_2_p'>All</p>
              </li>
              <li>
                <p>Bakery</p>
              </li>
              <li>
                <p>Burger</p>
              </li>
              <li>
                <p>Coffee</p>
              </li>
              <li>
                <p>Chicken</p>
              </li>
              <li>
                <p>Pizza</p>
              </li>
              <li>
                <p>Sea Food</p>
              </li>
            </ul>
            <div className='div2-1-3_3'>
              {data.map((item, index) => (
              <div key={index}>
                <img src={get9} />
                <h3>{item.name}</h3>
                <p>{item.ingredients}</p>
              </div>
              ))};
            </div>
          </div>
        </div>
        <div className='div2-2'>
          <div className='div2-2-1'>
            <div className='div2-2-1_div1'>
              <h3>Most Ordered</h3>
              <button>⋁  Today</button>
            </div>
            <ul>
            {banner_link.map((items, indexs) => {
              return (
                <li key={indexs}>
                  <img src={get9} alt="" />
                  <div className='div2-2-1_div2'>
                    <h4>{items.h4}</h4>
                    <p>{items.p}</p>
                  </div>
                </li>
              )
            })}
            <button>View All</button>
            </ul>
          </div>
          <div className='div2-2-2'>
            <h2>Restaurant Ratings</h2>
            <ul>
            {banner_link2.map((item2, index2) => {
              return (
                <li key={index2}>
                  <img src={get9} alt="" />
                  <div className='div2-2-2-1'>
                    <h4>{item2.h4}</h4>
                    <p>{item2.p}</p>
                  </div>
                  <p>⭐⭐⭐⭐⭐</p>
                </li>
              )
            })}
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
};

export default Banner;