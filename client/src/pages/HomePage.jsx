import { Link } from 'react-router-dom';
import { useEffect } from 'react';

const HomePage = () => {
  useEffect(() => {
    document.title = 'Home | RestoManage';
  }, []);

  return (
    <main>
      <section className="hero">
        <div>
          <h2>Welcome to RestoManage</h2>
          <p>Experience delicious meals with a modern restaurant management system.</p>
          <div className="buttons">
            <Link to="/menu" className="btn">Explore Menu</Link>
            <Link to="/consumers" className="btn secondary">Register</Link>
          </div>
        </div>
      </section>
      <section className="section"><h3>About Us</h3><p>We serve curated dishes made with fresh ingredients.</p></section>
      <section className="section"><h3>Menu Preview</h3><p>Broccoli Pie, Eggplant Smoothie, Watermelon Sushi and more.</p></section>
      <section className="section"><h3>Working Hours</h3><p>Mon-Sun: 9:00 AM - 11:00 PM</p></section>
    </main>
  );
};

export default HomePage;
