import { useState } from "react";
import { LoggerComponent } from "./components/LoggerComponent";
import { ToggleWrapper } from "./components/ToggleWrapper";

function App() {
  const [isVisible, setIsVisible] = useState(false);

  function toggleVisibility() {
    setIsVisible((prev) => !prev);
  }

  return (
    <div>
      <ToggleWrapper isVisible={isVisible} onToggle={toggleVisibility} />
      {isVisible && <LoggerComponent />}
    </div>
  );
}

export default App;
