import React from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import img1 from "/assets/TrendingNow/TrendingNow1.png";
import img2 from "/assets/TrendingNow/TrendingNow2.png";
import img3 from "/assets/TrendingNow/TrendingNow3.png";
import img4 from "/assets/TrendingNow/TrendingNow4.png";
import img5 from "/assets/TrendingNow/TrendingNow5.png";
import img6 from "/assets/TrendingNow/TrendingNow6.png";
import img7 from "/assets/TrendingNow/TrendingNow7.png";
import img8 from "/assets/TrendingNow/TrendingNow8.png";
import img9 from "/assets/TrendingNow/TrendingNow9.png";
import img10 from "/assets/TrendingNow/TrendingNow10.png";

// Import Swiper styles
import "swiper/css";
import "swiper/css/navigation";

// import "./styles.css";
import "./trendingstyles.css";

// import required modules
import { Navigation, Autoplay, Pagination } from "swiper/modules";

const TrendingNow = () => {
  return (
    <div className="grid grid-cols-12 items-center justify-center">
      <div className="my-10 col-span-3 z-10 flex flex-col justify-center ml-10">
        <h2 className="text-4xl font-bold">New Arrivals</h2>
        <p>Fashion is not just about clothes but also about self-expression</p>
        <button className="btn btn-primary">Shop Now</button>
      </div>
      <div className="col-span-9">
        <Swiper
          slidesPerView={3}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          modules={[Autoplay, Pagination]}
          className="mySwiper mr-10"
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
          <SwiperSlide>
            <img src={img6} alt="heroImg6" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={img7} alt="heroImg7" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={img8} alt="heroImg8" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={img9} alt="heroImg9" />
          </SwiperSlide>
          <SwiperSlide>
            <img src={img10} alt="heroImg10" />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default TrendingNow;
