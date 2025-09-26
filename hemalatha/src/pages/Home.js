import React from 'react'
// import img from "/images/hemalatha/src/images/All_Range-Banner-1920X1000.webp"
// import img1 from"/images/hemalatha/src/images/Spice_Mix-Banner-1920X1000.webp"
// import img2 from"/images/hemalatha/src/images/Gujarat-Special-Banner-1920X1000.webp"

import img from "../images/All_Range-Banner-1920X1000.webp"
import img1 from "../images/Spice_Mix-Banner-1920X1000.webp"
import img2 from "../images/Gujarat-Special-Banner-1920X1000.webp"
import img3 from "../images/amb-klm-100g-1_1880x.webp"
import img4 from "../images/amb-klm-100g-1_1880x.webp"
import img5 from "../images/SUH-KKG-200-pouch-1_1880x (1).webp"
import img6 from "../images/SUH-SBM-200g-pouch-packof2-1.webp"

const Home = () => {
  return (
    <div>
      <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={img} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={img1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={img2} class="d-block w-100" alt="..."/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>

</div>
<div class="row">
  <div class="col-3">
<div class="card">
  <img src={img3} class="pt-4" alt="..."/>
  <div class="card-body">
    <h6 class="card-title">Suhana Kitchen King Masala Pouch </h6>
    <p class="xs">Truly aromatic spice blend for mouth-watering north Indian curries</p> 
    <p class="pe-3">Vendor: Suhana Masale</p>
<p class="pe-3">SKU: SUH-KKG-pouch</p>
<p class="pe-3">Availability: In Stock</p>
<p class="pe-3"> MRP ₹ 174.00</p>
  </div>
</div>
</div>

<div class="col-3">
<div class="card">
  <img src={img4} class="pt-4" alt="..."/>
  <div class="card-body">
    <h6 class="card-title"> Ambari Turmeric Powder Pouch</h6>
    <p class="card-text">Ambari Turmeric Powder is packed with utmost care to preserve its freshness,
       colour, and flavour. Add Suhana's</p>
       <p class="pe-3"> Vendor: Suhana Masale</p>
<p class="pe-3">SKU: AMB-TUR-pouch-2</p>
  <p class="pe-3">Availability: In Stock</p>
    <p class="pe-3">MRP ₹ 92.00</p>
  </div>
</div>
</div>
<div class="col-3">
<div class="card">
  <img src={img5} class="pt-4" alt="..."/>
  <div class="card-body">
    <h6 class="card-title">Suhana Kitchen King Masala Pouch</h6>
    <p class="card-text">Truly aromatic spice blend for mouth-watering north Indian curries</p>
 <p class="pe-3">Vendor: Suhana Masale</p>
 <p class="pe-3">SKU: SUH-KKG-pouch</p>
 <p class="pe-3">Availability: In Stock</p>
 <p class="pe-3">MRP ₹ 174.00</p>
  </div>
</div>
</div>
<div class="col-3">
<div class="card">
  <img src={img6} class="pt-4" alt="..."/>
  <div class="card-body">
    <h5 class="card-title">Suhana Sabji Masala Pouch</h5>
    <p class="card-text">A simple spice blend for all vegetables dishes</p>
<p class="pe-3">Vendor: Suhana Masale</p>
<p class="pe-3">SKU: SUH-SBM-pouch</p>
<p class="pe-3">Availability: In Stock</p>
<p class="pe-3">MRP ₹ 139.00</p>
  </div>
</div>
</div>
</div>
    </div>
  )
}

export default Home
