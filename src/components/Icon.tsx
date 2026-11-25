interface IconProps {
  name: string;
  className?: string;
}

/** Google Material Symbols icon (font loaded in index.html). */
function Icon({ name, className = '' }: IconProps) {
  return <span className={`material-symbols-outlined ${className}`}>{name}</span>;
}

export default Icon;
