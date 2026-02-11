import './Header.css';
import get1 from '../../assets/get1.png';

const Header = ({ header_list }) => {
  console.log(header_list);
  return (
    <div className='header'>
    {header_list.map((item, index) => {
      return (
        <div key={index}>
          <div className='he-div'>
            <img src={get1} alt="" />
            <h2>{item.h2}</h2>
          </div>
          <nav>
            <ul>
              <li className='he-li'>
                <a className='he-a'>{item.a1}</a>
                <a>{item.a2}</a>
              </li>
            {item.header_link.map((items, indexs) => {
              return (
                <li key={indexs}>
                  <a className='he-a'>{items.a1}</a>
                  <a>{items.a2}</a>
                </li>
              )
            })}
            </ul>
          </nav>
        </div>
      )
    })}
    </div>
  )
};

export default Header;