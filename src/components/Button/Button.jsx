export default function Button({
  as: Component = 'button',
  variant = 'red',
  className = '',
  children,
  ...props
}) {
  const buttonClassName = `btn btn--${variant}${className ? ` ${className}` : ''}`

  return (
    <Component className={buttonClassName} {...props}>
      {children}
    </Component>
  )
}
