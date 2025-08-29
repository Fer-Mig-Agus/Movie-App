import { useEffect, useState, type FC } from "react";
import { Typography } from "@mui/material";
import axios from "axios";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import { Box } from "@mui/material";


interface Props{
  title:string,
  slug:string,
}

const Carousel: FC<Props> = ({title,slug}) => {
  const [movies, setMovies] = useState<any[]>([]);

  const getMovies = async () => {
    const url:string = `${import.meta.env.VITE_BASE_URL}/3/${slug}?api_key=${import.meta.env.VITE_API_KEY}`;
    const { data } = await axios.get(url);
    setMovies(data.results);
  };

  useEffect(() => {
    getMovies();
    return () => {};
  }, []);
  return (
    <Box sx={{
      marginBottom:6
    }}>
      <Typography
        fontWeight={400}
        sx={{
          color: "#fff",
          fontSize: "20px",
          marginBottom: 1,
        }}
      >
        {title}
      </Typography>
      <Swiper
        modules={[Navigation]}
        spaceBetween={3}
        slidesPerView={5}
        navigation
        onSlideChange={() =>{}}
        onSwiper={() =>{} }
      >
        {movies.map((film) => (
          <SwiperSlide>
            <img
              style={{
                width: "100%",
                aspectRatio: "16/9",
                objectFit: "cover",
                borderRadius: 10,
              }}
              src={`http://image.tmdb.org/t/p/w500/${film.poster_path}`}
              alt=""
            />
          </SwiperSlide>
        ))}
      </Swiper>
    </Box>
  );
};

export default Carousel;
