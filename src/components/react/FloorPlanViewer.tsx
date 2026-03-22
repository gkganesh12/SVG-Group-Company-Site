import { useState, useRef, useEffect } from 'react';

interface FloorPlan {
  type: string;
  carpetArea: string;
  price: string;
  image: string;
}

interface FloorPlanViewerProps {
  floorPlans: FloorPlan[];
}

export default function FloorPlanViewer({ floorPlans }: FloorPlanViewerProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const prevIndexRef = useRef(0);

  const activePlan = floorPlans[activeIndex];

  const handleTabClick = (index: number) => {
    if (index === activeIndex || isTransitioning) return;
    prevIndexRef.current = activeIndex;
    setIsTransitioning(true);
    setTimeout(() => {
      setActiveIndex(index);
      setTimeout(() => setIsTransitioning(false), 50);
    }, 300);
  };

  // Preload all images
  useEffect(() => {
    floorPlans.forEach((plan) => {
      const img = new Image();
      img.src = plan.image;
    });
  }, [floorPlans]);

  if (!floorPlans || floorPlans.length === 0) return null;

  return (
    <div className="max-w-5xl mx-auto">
      {/* Tab buttons */}
      <div className="flex justify-center mb-12">
        <div
          className="inline-flex rounded-full p-1.5"
          style={{ backgroundColor: '#1C1917' }}
        >
          {floorPlans.map((plan, index) => (
            <button
              key={plan.type}
              onClick={() => handleTabClick(index)}
              className="relative px-6 py-3 text-sm font-semibold uppercase tracking-wider transition-all duration-300 rounded-full"
              style={{
                color: index === activeIndex ? '#1C1917' : 'rgba(255,255,255,0.5)',
                backgroundColor: index === activeIndex ? '#B8976A' : 'transparent',
                minWidth: '120px',
                fontFamily: "'DM Sans', 'Inter', sans-serif",
                letterSpacing: '0.1em',
              }}
            >
              {plan.type}
            </button>
          ))}
        </div>
      </div>

      {/* Content card */}
      <div
        className="rounded-2xl overflow-hidden shadow-2xl"
        style={{ backgroundColor: '#ffffff' }}
      >
        <div className="grid grid-cols-1 lg:grid-cols-5">
          {/* Image area — takes 3 columns */}
          <div
            className="lg:col-span-3 relative overflow-hidden"
            style={{ minHeight: '420px', backgroundColor: '#F5F0EB' }}
          >
            {/* Subtle pattern overlay */}
            <div
              className="absolute inset-0 opacity-[0.03] pointer-events-none z-10"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 1px 1px, #1C1917 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
            />
            <img
              src={activePlan.image}
              alt={`${activePlan.type} Floor Plan`}
              className="w-full h-full object-contain p-8 lg:p-12 relative z-0"
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? 'scale(0.96)' : 'scale(1)',
                transition: 'opacity 0.4s cubic-bezier(0.4,0,0.2,1), transform 0.4s cubic-bezier(0.4,0,0.2,1)',
              }}
            />
          </div>

          {/* Details panel — takes 2 columns */}
          <div className="lg:col-span-2 p-8 lg:p-10 flex flex-col justify-center">
            {/* Config title */}
            <div
              style={{
                opacity: isTransitioning ? 0 : 1,
                transform: isTransitioning ? 'translateY(12px)' : 'translateY(0)',
                transition: 'opacity 0.4s cubic-bezier(0.4,0,0.2,1), transform 0.4s cubic-bezier(0.4,0,0.2,1)',
              }}
            >
              <p
                className="text-xs font-medium uppercase mb-2"
                style={{
                  color: '#B8976A',
                  letterSpacing: '0.25em',
                  fontFamily: "'DM Sans', 'Inter', sans-serif",
                }}
              >
                Configuration
              </p>
              <h3
                className="text-3xl lg:text-4xl font-bold mb-8"
                style={{
                  color: '#1C1917',
                  fontFamily: "'Playfair Display', Georgia, serif",
                  lineHeight: 1.2,
                }}
              >
                {activePlan.type}
              </h3>

              {/* Specs */}
              <div className="space-y-5 mb-10">
                <div className="flex items-center justify-between pb-4" style={{ borderBottom: '1px solid #F5F0EB' }}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(184,151,106,0.1)' }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="#B8976A"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M3.75 3.75v4.5m0-4.5h4.5m-4.5 0L9 9M3.75 20.25v-4.5m0 4.5h4.5m-4.5 0L9 15M20.25 3.75h-4.5m4.5 0v4.5m0-4.5L15 9m5.25 11.25h-4.5m4.5 0v-4.5m0 4.5L15 15"
                        />
                      </svg>
                    </div>
                    <span
                      className="text-sm"
                      style={{ color: '#78716C', fontFamily: "'DM Sans', 'Inter', sans-serif" }}
                    >
                      Carpet Area
                    </span>
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: '#1C1917', fontFamily: "'DM Mono', monospace" }}
                  >
                    {activePlan.carpetArea}
                  </span>
                </div>

                <div className="flex items-center justify-between pb-4" style={{ borderBottom: '1px solid #F5F0EB' }}>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center"
                      style={{ backgroundColor: 'rgba(184,151,106,0.1)' }}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-4 h-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="#B8976A"
                        strokeWidth={1.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.25 18.75a60.07 60.07 0 0115.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 013 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 00-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 01-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 003 15h-.75M15 10.5a3 3 0 11-6 0 3 3 0 016 0zm3 0h.008v.008H18V10.5zm-12 0h.008v.008H6V10.5z"
                        />
                      </svg>
                    </div>
                    <span
                      className="text-sm"
                      style={{ color: '#78716C', fontFamily: "'DM Sans', 'Inter', sans-serif" }}
                    >
                      Price
                    </span>
                  </div>
                  <span
                    className="text-sm font-bold"
                    style={{ color: '#1C1917', fontFamily: "'DM Mono', monospace" }}
                  >
                    {activePlan.price}
                  </span>
                </div>
              </div>

              {/* CTA Button */}
              <a
                href="/contact"
                className="group relative inline-flex items-center justify-center w-full px-8 py-4 text-sm font-semibold uppercase overflow-hidden rounded-sm"
                style={{
                  backgroundColor: '#B8976A',
                  color: '#1C1917',
                  letterSpacing: '0.15em',
                  fontFamily: "'DM Sans', 'Inter', sans-serif",
                  transition: 'all 0.4s cubic-bezier(0.4,0,0.2,1)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = '#1C1917';
                  e.currentTarget.style.color = '#ffffff';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = '#B8976A';
                  e.currentTarget.style.color = '#1C1917';
                }}
              >
                <span className="relative z-10 flex items-center gap-2">
                  Enquire Now
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </span>
              </a>

              {/* Subtle note */}
              <p
                className="text-center mt-4 text-xs"
                style={{ color: '#78716C', fontFamily: "'DM Sans', 'Inter', sans-serif" }}
              >
                Get a callback within 30 minutes
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Pagination dots for mobile */}
      <div className="flex justify-center gap-2 mt-6 lg:hidden">
        {floorPlans.map((_, index) => (
          <button
            key={index}
            onClick={() => handleTabClick(index)}
            className="w-2 h-2 rounded-full transition-all duration-300"
            style={{
              backgroundColor: index === activeIndex ? '#B8976A' : '#D6D3D1',
              transform: index === activeIndex ? 'scale(1.3)' : 'scale(1)',
            }}
            aria-label={`View ${floorPlans[index].type}`}
          />
        ))}
      </div>
    </div>
  );
}
