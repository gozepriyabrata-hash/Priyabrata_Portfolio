import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Mentor & Product Strategy Contributor</h4>
                <h5>Campus Connect</h5>
              </div>
              <h3>2026</h3>
            </div>
            <p>
              Mentored 50+ students on optimal college selection and career trajectory planning based on academic performance. Conducted 1:1 sessions to resolve complex academic queries and improve decision-making clarity. Contributed to product strategy by identifying key student challenges and enhancing digital advisory solutions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Organizing Committee Member</h4>
                <h5>Polaris School of Technology</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Managed logistics and technical coordination for large-scale orientation programs and institutional workshops, ensuring smooth execution.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Freelance Frontend Developer</h4>
                <h5>Self-Employed</h5>
              </div>
              <h3>1+ Year</h3>
            </div>
            <p>
              Developed and maintained responsive web applications using modern frontend technologies. Collaborated with clients and designers to deliver scalable UI solutions. Improved application performance through optimized components and reduced load time. Integrated APIs for smooth frontend-backend communication.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Bachelor of Technology (B.Tech CSE)</h4>
                <h5>Polaris School of Technology</h5>
              </div>
              <h3>2025 – 2029</h3>
            </div>
            <p>
              Pursuing Bachelor of Technology in Computer Science and Engineering at Polaris School of Technology, Bangalore.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Intermediate (Class XII)</h4>
                <h5>Panskura Bradley Birt High School</h5>
              </div>
              <h3>2023 – 2025</h3>
            </div>
            <p>
              Completed Intermediate (Class XII) education at Panskura Bradley Birt High School, Panskura.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Matriculation (Class X)</h4>
                <h5>Panskura Bradley Birt High School</h5>
              </div>
              <h3>2021 – 2023</h3>
            </div>
            <p>
              Completed Matriculation (Class X) education at Panskura Bradley Birt High School, Panskura.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
