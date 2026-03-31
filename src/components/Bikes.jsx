import React from "react";

const bikes = [
  {
    name: "Mountain Bike",
    image:
      "https://images.unsplash.com/photo-1576435728678-68d0fbf94e91?w=600&q=80",
    description: "Built for rough terrain and thrilling trails.",
  },
  {
    name: "Road Bike",
    image:
      "https://images.unsplash.com/photo-1485965120184-e220f721d03e?w=600&q=80",
    description: "Lightweight and fast for smooth city roads.",
  },
  {
    name: "Electric Bike",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    description: "Effortless rides with powerful electric assist.",
  },
];

const Bikes = () => {
  return (
    <section id="bikes" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-10">Our Bikes</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {bikes.map((bike) => (
            <div
              key={bike.name}
              className="bg-white rounded-xl overflow-hidden shadow hover:shadow-lg transition-shadow"
            >
              <img
                src={bike.image}
                alt={bike.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <h3 className="text-lg font-semibold">{bike.name}</h3>
                <p className="text-gray-500 text-sm mt-1">{bike.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Bikes;
