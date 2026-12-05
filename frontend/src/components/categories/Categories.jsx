import "../../styles/Categories.css";

function Categories() {
  const categories = [
    { icon: "🎵", title: "Concert" },
    { icon: "💍", title: "Wedding" },
    { icon: "🎂", title: "Birthday" },
    { icon: "🏢", title: "Corporate" },
    { icon: "🎉", title: "Festival" },
    { icon: "🍽️", title: "Catering" },
  ];

  return (
    <section className="categories">

      <h2>Browse Categories</h2>
      <p>Discover events that match your style.</p>

      <div className="category-container">

        {categories.map((item, index) => (
          <div className="category-card" key={index}>

            <div className="category-icon">
              {item.icon}
            </div>

            <h3>{item.title}</h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Categories;