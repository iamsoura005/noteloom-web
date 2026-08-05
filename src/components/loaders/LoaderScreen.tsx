/** Honeycomb spinner — 7 cells, verbatim from the source pages. */
export function Honeycomb(): JSX.Element {
  return (
    <div className="honeycomb" aria-hidden="true">
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
      <div />
    </div>
  );
}

interface LoaderScreenProps {
  hidden: boolean;
}

/** Fixed boot loader; `hidden` drives the `.is-hidden` fade-out. */
export function LoaderScreen({ hidden }: LoaderScreenProps): JSX.Element {
  return (
    <div
      className={`loader-screen${hidden ? ' is-hidden' : ''}`}
      role="status"
      aria-label="Loading NoteLoom"
    >
      <Honeycomb />
    </div>
  );
}
