import './App.css';
import Header from './component/Header';
import Footer from './component/Footer';
import Home from './pages/Home';
import PureSpicesHing from './pages/PureSpicesHing';
import SpecialBlends from './pages/SpecialBlends';
import SpiceMixes from './pages/SpiceMixes';
import ReadyToEat from './pages/ReadyToEat';
import PicklesPapadsChutneys from './pages/PicklesPapadsChutneys';
import AmbariSpices from './pages/AmbariSpices';
import Viewall from './pages/viewall';
import {BrowserRouter,Routes,Route} from 'react-router-dom';




function App() {
  return (
    <div className="App">
      <BrowserRouter>
<Header/>
<Routes>
<Route path="/" element={<Home/>}/>
<Route path="/purespiceshing" element={<PureSpicesHing />}/>
<Route path="/specialBlends" element={<SpecialBlends/>}/>
<Route path="/spiceMixes" element={<SpiceMixes/>}/>
<Route path="/readyToEat" element={<ReadyToEat/>}/>
<Route path="/picklesPapadsChutneys" element={<PicklesPapadsChutneys/>}/>
<Route path="/ambariSpices" element={<AmbariSpices/>}/>
<Route path="/viewall" element={<Viewall/>}/>
</Routes>
<Footer/>
</BrowserRouter>


    </div>
  );
}

export default App;
