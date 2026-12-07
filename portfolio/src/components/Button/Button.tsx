import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import './Button.css';

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'md' | 'sm';

interface BaseProps {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

interface InternalLinkProps extends BaseProps {
  to: string;
  href?: never;
  external?: never;
  type?: never;
  disabled?: never;
  onClick?: never;
}

interface ExternalLinkProps extends BaseProps {
  href: string;
  external?: boolean;
  to?: never;
  type?: never;
  disabled?: never;
  onClick?: never;
}

interface ActionButtonProps extends BaseProps {
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
  onClick?: () => void;
  to?: never;
  href?: never;
  external?: never;
}

type ButtonProps = InternalLinkProps | ExternalLinkProps | ActionButtonProps;

export function Button(props: ButtonProps) {
  const { children, variant = 'primary', size = 'md', className = '' } = props;
  const classes = `btn btn--${variant} btn--${size} ${className}`.trim();

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
      </Link>
    );
  }

  if (props.href !== undefined) {
    const isExternal = props.external ?? true;
    return (
      <a
        href={props.href}
        className={classes}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={props.type ?? 'button'}
      disabled={props.disabled}
      onClick={props.onClick}
      className={classes}
    >
      {children}
    </button>
  );
}
