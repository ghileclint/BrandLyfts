import styles from "./Button.module.css";

export default function Button({
  children,
  href,
  variant = "primary",
  size,
  block = false,
  className = "",
  ...rest
}) {
  const classes = [
    styles.btn,
    styles[variant],
    size === "sm" && styles.sm,
    block && styles.block,
    className,
  ]
    .filter(Boolean)
    .join(" ");

  if (href) {
    return (
      <a href={href} className={classes} {...rest}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...rest}>
      {children}
    </button>
  );
}
