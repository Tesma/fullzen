import type { ComponentType, SVGProps } from 'react';
import style from './ButtonIcon.module.css';

interface ButtonIconProps {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  className?: string;
  isBad?: boolean; //legacy
  type?: 'normal' | 'bad' | 'good';
  stopPropagation?: boolean;
  onClick?: () => void;
  ariaLabel?: string | undefined;
}

export function ButtonIcon({
  icon: Icon,
  className,
  isBad,
  ariaLabel,
  stopPropagation = false,
  onClick = () => {},
  type = 'normal',
}: ButtonIconProps) {
  let classes = `${style.button}`;

  if (isBad || type === 'bad') {
    classes = `${classes} ${style.badButton}`;
  }

  return (
    <button
      className={`${classes} ${className}`}
      onClick={(e: React.MouseEvent<HTMLButtonElement>) => {
        if (stopPropagation) {
          e.stopPropagation();
        }
        onClick();
      }}
      aria-label={ariaLabel}
    >
      <Icon className={style.image} />
    </button>
  );
}
