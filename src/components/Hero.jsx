import heroImg from '../assets/hero.svg';

const Hero = () => {
  return (
    <section className='hero'>
      <div className='hero-center'>
        <div className='hero-title'>
          <h1>Contentful CMS</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero
            architecto ducimus suscipit consequuntur laudantium aperiam officiis
            iure iste necessitatibus repudiandae impedit nulla unde perspiciatis
            at, saepe in esse debitis atque!
          </p>
        </div>
        <div className='img-container'>
          <img src={heroImg} alt='Woman and the browser' className='img' />
        </div>
      </div>
    </section>
  );
};

export default Hero;
