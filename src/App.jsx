import Head from './components/Header/Header'
import Article from './components/pages/HomePage/components/Block1/Article/Article'
import Line from './components/pages/HomePage/components/Line/Line'
import Brands from './components/pages/HomePage/components/Brands/Brands'
import Compare from './components/pages/HomePage/components/Compare/Compare'
import Reviews from './components/pages/HomePage/components/reviews/Reviews'
import Footer from './components/Footer/Footer'
import './App.css'

function App() {
 
  return (
    <>
      <Head></Head>
      <Article></Article>
      <Line></Line>
      <Brands></Brands>
      <Compare></Compare>
      <Reviews></Reviews>
      <Footer></Footer>
    </>
  )
}

export default App
