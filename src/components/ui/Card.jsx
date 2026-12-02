import './Card.css';

export default function Card({
  title,
  subtitle,
  badge,
  footer,
  variant = 'default',
  interactive = false,
  className = '',
  children,
  ...rest
}) {
  const hasHeader = Boolean(title || subtitle || badge);

  const classes = [
    'ui-card',
    `ui-card-${variant}`,
    interactive ? 'ui-card-interactive' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <article className={classes} {...rest}>
      {hasHeader && (
        <header className="ui-card-header">
          <div className="ui-card-titles">
            {title && <h3 className="ui-card-title">{title}</h3>}
            {subtitle && <p className="ui-card-subtitle">{subtitle}</p>}
          </div>
          {badge && <span className="ui-card-badge">{badge}</span>}
        </header>
      )}

      {children !== undefined && children !== null && (
        <div className="ui-card-body">{children}</div>
      )}

      {footer && <footer className="ui-card-footer">{footer}</footer>}
    </article>
  );
}
