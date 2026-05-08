
import Rating from "@mui/material/Rating";
import StarIcon from "@mui/icons-material/Star";
export default function WorkersProfile() {

  return (
    <>

      <div className="case"><h6>WORKERS PROFILE</h6><br />
        <h3>Verified With KYC</h3>
      </div>
      <div className="profile">
        <div className="profile1">
          <div className="avatar">MR</div>
          <div>
            <h2>Mohammed Rashid</h2>
            <p>Master Carpenter • 15 years experience</p>

            <div className="badges">
              <span className="green">KYC Verified</span>
              <span className="orange">Available</span>
              <span>Aadhar Linked</span>
              <span>148 Jobs Done</span>
            </div>
          </div>
        </div>

        <div className="rating">
          <p>Rating</p>
          <h2>4.9</h2>
          <Rating
            value={4.9}
            precision={0.1}
            readOnly
            icon={<StarIcon fontSize="inherit" />}
            emptyIcon={<StarIcon fontSize="inherit" />}
          />
        </div>
      </div>

      <div className="content">

        <div className="skills">
          <h3>SKILLS</h3>

          <p>Furniture Making</p>
          <div className="bar"><div></div></div>

          <p>Formwork</p>
          <div className="bar"><div></div></div>

          <p>Roofing</p>
          <div className="bar"><div></div></div>

          <p>Interior Work</p>
          <div className="bar"><div></div></div>
        </div>

        <div className="details">
          <h3>DETAILS</h3>
          <p>📍 Chennai, TN</p>
          <p>💼 Daily or Contract</p>
          <p>🗣️ Tamil, Hindi, English</p>
          <p>🛠️ Own tools available</p>
          <p>🚗 Can relocate (300km)</p>
        </div>

      </div>

      <div className="actions">
        <button className="primary">Message Worker →</button>
        <button className="secondary">Book Appointment</button>
      </div>
      <div className="process">
        <h2>How it works</h2>

        <div className="steps">
          <div className="step">
            <div className="circle">1</div>
            <h4>Register & Verify</h4>
            <p>Workers upload KYC docs. <br />
              Clients do quick sign-up</p>
          </div>

          <div className="step">
            <div className="circle">2</div>
            <h4>Post or Browse</h4>
            <p>Clients post requirements. <br />
              workers search available work
            </p>

          </div>

          <div className="step">
            <div className="circle">3</div>
            <h4>Connect & Negotiate</h4>
            <p>Direct messaging and rate <br />
              negotiation in-app.</p>
          </div>

          <div className="step">
            <div className="circle">4</div>
            <h4>Commit & Track</h4>
            <p>Confirm appointment, track daily <br />
              attendance and progress.</p>
          </div>
        </div>
      </div>


      <div className="cta">
        <h2>Ready to build your team?</h2>
        <p>Join 24,000+ workers and 6,000+ clients</p>
        <button>I Need Workers</button>
        <button className="outline">I Am a Worker</button>
      </div>

      <div className="foot">
        <p>BUILDFORCE</p>
        <h6>Privacy</h6>
        <h6>Terms</h6>
        <h6>Help</h6>
        <h6>Contact</h6>
        <h6  className="copyright">
          © 2025 BuildForce. India's Construction Labour Network.</h6>
        </div>


    </>
  )
}
