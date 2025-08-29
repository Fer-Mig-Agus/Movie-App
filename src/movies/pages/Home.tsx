import MainLayout from "../layout/MainLayout";
import Carousel from "../components/Carousel";

const Home = () => {
  return (
    <MainLayout>
      {/* <h1 style={{
        width:'100%',
        display:'flex',
        justifyContent:'center',
        alignItems:'center',
        color:'white'
      }}>Most Searched</h1> */}
      <Carousel title='Lo mas visto' slug="trending/all/week"/>
      <Carousel title='' slug="discover/movie"/>
      <Carousel title='' slug=""/>
      <Carousel title='' slug=""/>
      <Carousel title='' slug=""/>
      <Carousel title='' slug=""/>
      <Carousel title='' slug=""/>
      <Carousel title='' slug=""/>




    </MainLayout>
  );
};

export default Home;
