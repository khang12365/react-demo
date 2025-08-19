import videoHomePgae from "../../assets/video-homepage.mp4";
const HomePage = (props) => {
  return (
    <div className="homepage-container">
      <video autoPlay muted loop>
        <source src={videoHomePgae} type="video/mp4" />
      </video>
      <div className="homepage-content">
        <div className="homepage-title1">There's a better way to ask</div>
        <div className="homepage-title2">
          You don't want to make a boring form. And you audience answer one.
          Create a typeform instead-and make everyone happy.
        </div>
        <div className="homepage-title3">
          <button>Get's started. It's free</button>
        </div>
      </div>
    </div>
  );
};
export default HomePage;
