import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&amp;</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead Media Buyer</h4>
                <h5>Anolipi Digital</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Managing high-scale advertising accounts with total spend
              exceeding $1M. Executing full-funnel scaling strategies using
              Bid Cap, Cost Cap, and ROAS models to maximize campaign
              performance and revenue growth.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BSc in Computer Science &amp; Engineering</h4>
                <h5>Leading University</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Pursuing a degree with relevant coursework in Data Structures,
              Algorithms, and Database Systems. Focused on Data Analytics &amp;
              Digital Marketing to complement hands-on industry experience.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Lead Media Buyer</h4>
                <h5>Anolipi Digital</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Optimizing campaign performance through data-driven insights and
              audience segmentation. Utilizing tools like Maximixer, Minit
              Media, Pubpower, Tarzo, and Cortex for automation and scaling —
              generating $1.3M+ in revenue with a consistent 30%+ ROI.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
