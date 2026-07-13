import React, { useState } from 'react';

function App() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);

  const services = [
    { id: 1, name: 'Main Service', port: 5001, icon: '🏠', color: 'from-blue-500 to-blue-600' },
    { id: 2, name: 'Product Service', port: 5002, icon: '📦', color: 'from-purple-500 to-purple-600' },
    { id: 3, name: 'Cart Service', port: 5003, icon: '🛒', color: 'from-pink-500 to-pink-600' },
    { id: 4, name: 'User Service', port: 5004, icon: '👤', color: 'from-green-500 to-green-600' },
    { id: 5, name: 'Order Service', port: 5005, icon: '📋', color: 'from-orange-500 to-orange-600' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-center p-6">
      {/* Background animation */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center mb-16">
        <h1 className="text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 mb-4 animate-fade-in">
          🚀 E-Commerce Hub
        </h1>
        <p className="text-xl text-gray-300 font-light">
          Microservices Architecture with 3D Magic
        </p>
      </div>

      {/* Services Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-7xl">
        {services.map((service) => (
          <div
            key={service.id}
            onMouseEnter={() => setHoveredCard(service.id)}
            onMouseLeave={() => setHoveredCard(null)}
            className="group perspective"
          >
            <div
              className="relative h-56 w-full transform transition-all duration-500 ease-out"
              style={{
                transformStyle: 'preserve-3d',
                transform: hoveredCard === service.id
                  ? 'rotateX(5deg) rotateY(-10deg) translateZ(20px) scale(1.05)'
                  : 'rotateX(0deg) rotateY(0deg) translateZ(0px)',
              }}
            >
              <div
                className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-2xl p-6 flex flex-col items-center justify-center shadow-2xl cursor-pointer overflow-hidden`}
                style={{
                  backfaceVisibility: 'hidden',
                }}
              >
                {/* Shine effect */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-500"></div>

                {/* Content */}
                <div className="relative z-10 text-center">
                  <div className="text-5xl mb-3 animate-bounce">{service.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-100 opacity-80">Port: {service.port}</p>
                </div>

                {/* Floating dots */}
                <div className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full opacity-30"></div>
                <div className="absolute bottom-4 left-4 w-2 h-2 bg-white rounded-full opacity-20"></div>
              </div>

              {/* Shadow */}
              <div
                className="absolute inset-0 bg-black rounded-2xl -z-10 transition-all duration-500"
                style={{
                  filter: hoveredCard === service.id ? 'blur(20px)' : 'blur(10px)',
                  opacity: hoveredCard === service.id ? 0.6 : 0.3,
                }}
              ></div>
            </div>
          </div>
        ))}
      </div>

      {/* Bottom text */}
      <div className="relative z-10 mt-16 text-center">
        <p className="text-gray-400 text-sm">
          Hover over cards for 3D effect • All services running on localhost
        </p>
      </div>
    </div>
  );
}

export default App;
