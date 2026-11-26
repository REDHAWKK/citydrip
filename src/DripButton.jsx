function DripButton({ children, href, className = '', ...props }) {
  const Tag = href ? 'a' : 'button'

  return (
    <Tag
      {...props}
      href={href}
      className={`drip-button ${className}`}
      {...(!href ? { type: 'button' } : {})}
    >
      <span className="drip-button-mark" aria-hidden="true">CD</span>
      <span>{children}</span>
      <span className="drip-button-stitch" aria-hidden="true" />
    </Tag>
  )
}

export default DripButton
