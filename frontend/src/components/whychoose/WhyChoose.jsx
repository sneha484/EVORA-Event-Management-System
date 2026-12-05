import "../../styles/WhyChoose.css";

function WhyChoose() {
  const features = [
    {
      icon: "🎫",
      title: "Easy Booking",
      desc: "Book concerts, weddings, birthdays and festivals in just a few clicks.",
    },
    {
      icon: "🤖",
      title: "AI Decoration",
      desc: "Upload your venue photo and get beautiful AI-powered decoration ideas instantly.",
    },
    {
      icon: "🛡️",
      title: "Verified Vendors",
      desc: "Choose trusted decorators, photographers, caterers and event planners.",
    },
    {
      icon: "💳",
      title: "Secure Payments",
      desc: "Fast, safe and secure online payment experience for every booking.",
    },
  ];

  return (
    <section className="why">
      <span className="why-tag">WHY EVORA</span>

      <h2>Everything You Need To Plan The Perfect Event</h2>

      <p>
        Evora helps you discover amazing events, book tickets, hire trusted
        vendors and generate AI decoration ideas — all in one platform.
      </p>

      <div className="why-container">
        {features.map((item, index) => (
          <div className="why-card" key={index}>
            <div className="why-icon">{item.icon}</div>

            <h3>{item.title}</h3>

            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default WhyChoose;