import React from 'react'
import { Link } from 'react-router-dom'


const Header = () => {
  return (
    <div>
        {/* <ul class="nav justify-content-end"><br></br> */}
  {/* <li class="nav-item">
    <a class="nav-link active" aria-current="page" href="#">Pure Spices & Hing 
</a>
  </li>
  <li class="nav-item">
    <a class="nav-link" href="#">Special Blends  </a>
  </li>
  <li class="nav-item">
    <a class="nav-link" href="#">Spice Mixes </a>
  </li>
  <li class="nav-item">
      <a class="nav-link" href="#">Ready To Eat </a>
  </li>
  <li class="nav-item">
      <a class="nav-link" href="#">Pickles, Papads & Chutneys </a>
  </li>
  <li class="nav-item">
      <a class="nav-link" href="#">Ambari Spices </a>
  </li>
  <li class="nav-item">
      <a class="nav-link" href="#">View All</a>
  </li>
</ul> */}

  <Link to="/" ><li>Home</li></Link>
   <Link to="/purespicesHing"><li>PureSpicesHing</li></Link>
    <Link to="/specialBlendsbmasala"><li>SpecialBlends</li></Link>
  <Link to="/spiceMixes"><li>SpiceMixes</li></Link>
  <Link to="/ReadyToEat"><li>ReadyToEat</li></Link>
  <Link to="/picklesPapadsChutneys"><li>PicklesPapadsChutneys</li></Link>
<Link to="/ambariSpices"><li>AmbariSpices</li></Link>
<Link to="/viewall"><li>Viewall</li></Link> 
</div>
  )
}

export default Header
