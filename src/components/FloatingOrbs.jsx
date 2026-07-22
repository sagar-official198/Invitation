const FloatingOrbs = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {[...Array(10)].map((_, index) => (
      <div
        key={index}
        className="absolute rounded-full blur-3xl"
        style={{
          width: `${80 + index * 12}px`,
          height: `${80 + index * 12}px`,
          top: `${8 + index * 7}%`,
          left: `${8 + (index % 4) * 19}%`,
          background: index % 2 === 0 ? 'rgba(201, 162, 39, 0.16)' : 'rgba(142, 108, 136, 0.16)',
          animation: `float ${6 + index * 0.6}s ease-in-out infinite`,
          animationDelay: `${index * 0.3}s`,
        }}
      />
    ))}
  </div>
)

export default FloatingOrbs
