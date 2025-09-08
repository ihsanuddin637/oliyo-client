import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import img1 from "/assets/hero1.png";
import img2 from "/assets/hero2.png";
import img3 from "/assets/hero3.png";
import img4 from "/assets/hero4.png";
import img5 from "/assets/hero5.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

import "./hero_style.css";

// import required modules
import { Navigation, Autoplay, Pagination } from "swiper/modules";

const Hero = () => {
  return (
    <div>
      <Swiper
        navigation={true}
        slidesPerView={1}
        loop={true}
        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        modules={[Navigation, Autoplay, Pagination]}
        className="mySwiper"
      >
        <SwiperSlide>
          <img src={img1} alt="heroImg1" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img2} alt="heroImg2" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img3} alt="heroImg3" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img4} alt="heroImg4" />
        </SwiperSlide>
        <SwiperSlide>
          <img src={img5} alt="heroImg5" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default Hero;
