export const Icon: React.FC<{
  color?: string;
  size?: number;
  name: string;
  strokeWidth?: number;
  className?: string;
}> = ({
  name,
  size = 24,
  color = 'currentColor',
  strokeWidth = 1.5,
  className,
}) => {
  return (
    <svg
      width={size}
      height={size}
      aria-hidden='true'
      style={{
        color,
      }}
      strokeWidth={strokeWidth}
      className={className}
    >
      <use href={`#icon-${name}`} />
    </svg>
  );
};
