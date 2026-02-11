import Header from "./components/header/Header";
import Banner from "./components/banner/Banner";

const data = [
  {
    h2: 'Logos`s Name',
    a1: '▥',
    a2: 'Dashboard',
    header_link: [
      {
        a1: '⌂',
        a2: 'Orders',
      },
      {
        a1: '▢',
        a2: 'Products',
      },
      {
        a1: '⋓',
        a2: 'My wallets',
      },
      {
        a1: '℗',
        a2: 'Help',
      },
      {
        a1: '⨷',  
        a2: 'Setting',
      },
      {
        a1: '[→',
        a2: 'Log out',
      },
    ],
  },
];

const data2 = [
  {
    h4: 'Spicy seasoned seafood noodles',
    p: '200 dishes ordered',
  },
  {
    h4: 'Salted pasta with mushroom sauce',
    p: '120 dishes ordered',
  },
  {
    h4: 'Beef dumpling in hot and sour soup',
    p: '80 dishes ordered',
  },
];

const data3 = [
  {
    h4: 'We`re open',
    p: '1,234 Reviews',
  },
  {
    h4: 'Beer',
    p: '1,234 Reviews',
  },
  {
    h4: 'Hard Rock Cafe',
    p: '1,234 Reviews',
  },
  {
    h4: 'The Fishery',
    p: '1,234 Reviews',
  },
  {
    h4: 'Top of the Mark',
    p: '1,234 Reviews',
  },
  {
    h4: 'Brass Tacks',
    p: '1,234 Reviews',
  },
  {
    h4: 'John’s Restaurant',
    p: '1,234 Reviews',
  },
  {
    h4: 'Radio City',
    p: '1,234 Reviews',
  },
];

const App = () => {
  return (
    <div style={{display: "flex"}}>
      <Header header_list={[...data]}/>
      <Banner banner_link={[...data2]} banner_link2={[...data3]}/>
    </div>
  )
};

export default App;