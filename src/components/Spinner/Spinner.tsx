import './Spinner.css';

interface SpinnerProps {
  size?: number;
}

export function Spinner({ size = 64 }: SpinnerProps) {
  return (
    <output
      className="spinner"
      style={{ ['--spinner-size' as string]: `${size}px` }}
      aria-label="Loading"
    >
      <span className="spinner__galaxy">
        <span className="spinner__arm" />
        <span className="spinner__arm" />
        <span className="spinner__arm" />
        <span className="spinner__core" />
      </span>
    </output>
  );
}
