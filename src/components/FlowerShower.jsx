const FlowerShower = () => (
  <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
    {Array.from({ length: 24 }).map((_, index) => {
      const size = 8 + (index % 4) * 4
      const hue = index % 2 === 0 ? 'rgba(255, 182, 193, 0.95)' : 'rgba(255, 255, 255, 0.95)'
      return (
        <div
          key={index}
          className="flower-petal absolute top-[-10%]"
          style={{
            left: `${(index * 100) / 24}%`,
            width: `${size}px`,
            height: `${size}px`,
            background: hue,
            opacity: 0.8,
            animation: `petal-fall ${4.2 + (index % 6) * 0.45}s linear infinite`,
            animationDelay: `${index * -0.25}s`,
            transform: `rotate(${index * 15}deg)`,
            boxShadow: '0 0 8px rgba(255,255,255,0.35)',
          }}
        />
      )
    })}
  </div>
)

export default FlowerShower
