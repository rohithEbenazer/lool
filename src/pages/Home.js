import React from "react";
import { Link } from "react-router-dom";
import Slider from "react-slick";
import "./Home.css";

const Home = () => {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    autoplay: true,
    autoplaySpeed: 3000,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
  };

  return (
    <div>
      {/* 🔹 Hero Carousel */}
      <section className="mb-10">
        <Slider {...settings}>
          <div>
            <div className="Iphone">
              <h1 className="Big sale iphone">Big Sale on iPhones! 📱</h1>
              <p className="text content">Get up to 20% OFF on Apple devices.</p>
              <Link to="/products?brand=Apple" className="product class">
                Shop Now
              </Link>
            </div>
          </div>

          <div>
            <div className="Samsung">
              <h1 className="big sale samsung">Samsung Galaxy Sale 🌌</h1>
              <p className="text content">Exclusive discounts on the latest Samsung models.</p>
              <Link to="/products?brand=Samsung" className="product class">
                Explore Deals
              </Link>
            </div>
          </div>

          <div>
            <div className="OnePlus">
              <h1 className="Bigsale oneplus">OnePlus Launch 🔥</h1>
              <p className="text content">Check out the brand new OnePlus series.</p>
              <Link to="/products?brand=OnePlus" className="product class">
                View More
              </Link>
            </div>
          </div>

          <div>
            <div className="Xiaomi">
              <h1>Best offer for Xiaomi!📱</h1>
              <p className="text content">Get up to 25% OFF on Xiaomi phones.</p>
              <Link to="/products?brand=Xiaomi" className="product class">
                View Now
              </Link>
            </div>
          </div>
        </Slider>
      </section>

      {/* 🔹 Categories */}
      <section className="mb-12">
        <h2 className="text-3xl font-bold mb-6">Shop by Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
          {/* Repeat for each category */}
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img
              src="https://www.apple.com/v/iphone/home/cd/images/meta/iphone__kqge21l9n26q_og.png"
              alt="Apple"
              className="mx-auto mb-2"
            />
            <p className="font-semibold">Apple</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img
              src="https://images.samsung.com/is/image/samsung/assets/in/explore/brand/5-best-android-mobile-phones-2022-in-india/banner-mobile-720x761-080422.jpg?$720_N_JPG$"
              alt="Samsung"
              className="mx-auto mb-2"
            />
            <p className="font-semibold">Samsung</p>
          </div>
          <div className="bg-white p-4 rounded-xl shadow hover:shadow-lg text-center cursor-pointer">
            <img
              src="https://img.etimg.com/thumb/width-420,height-315,imgsize-481039,resizemode-75,msid-77090140/magazines/panache/oneplus-nord-launched-with-90-hz-fluid-display-6-cameras-and-12gb-ram/oneplus-nord-will-be-available-in-two-colour-variants-gray-onyx-and-blue-marble-.jpg"
              alt="OnePlus"
              className="mx-auto mb-2"
            />
            <p className="font-semibold">OnePlus</p>
          </div>
          {/* Add the rest of the categories similarly */}
        </div>
      </section>
    </div>
  );
};

export default Home;
