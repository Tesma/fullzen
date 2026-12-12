import type { ComponentType, SVGProps } from 'react';
import style from './ButtonIcon.module.css';

interface ButtonIconProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
  isBad?: boolean;
  onClick?: () => void;
  ariaLabel?: string | undefined;
}

export function ButtonIcon({
  icon: Icon,
  className,
  isBad,
  ariaLabel,
  onClick,
}: ButtonIconProps) {
  let classes = `${style.button}`;

  if (isBad) {
    classes = `${classes} ${style.badButton}`;
  }

  return (
    <button
      className={`${classes} ${className}`}
      onClick={onClick}
      aria-label={ariaLabel}
    >
      <Icon className={style.image} />
    </button>
  );
}
