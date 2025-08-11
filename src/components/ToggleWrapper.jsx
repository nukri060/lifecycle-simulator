export function ToggleWrapper({ isVisible, onToggle }) {
  return (
    <button onClick={onToggle}>
      {isVisible ? "Hide" : "Show"} LoggerComponent
    </button>
  );
}
