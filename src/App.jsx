import { SmoothScroll } from './lib/smooth.jsx';
import { DataProvider } from './lib/data.jsx';
import { ReviewsProvider } from './lib/reviews.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import About from './components/About.jsx';
import Cakes from './components/Cakes.jsx';
import Process from './components/Process.jsx';
import Gallery from './components/Gallery.jsx';
import Reviews from './components/Reviews.jsx';
import RateUs from './components/RateUs.jsx';
import Instagram from './components/Instagram.jsx';
import Location from './components/Location.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <DataProvider>
      <ReviewsProvider>
        <SmoothScroll>
          <Header />
          <main>
            <Hero />
            <Menu />
            <About />
            <Cakes />
            <Process />
            <Gallery />
            <Reviews />
            <RateUs />
            <Instagram />
            <Location />
          </main>
          <Footer />
        </SmoothScroll>
      </ReviewsProvider>
    </DataProvider>
  );
}
