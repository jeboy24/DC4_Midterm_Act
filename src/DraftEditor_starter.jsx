import { useEffect, useRef, useState } from "react";

function DraftEditor() {
  const [text, setText] = useState("");

  // TODO 1
  const inputRef = useRef(null);

  // TODO 3
  const renderCount = useRef(0);
  renderCount.current += 1;

  // TODO 1
  useEffect(() => {
    inputRef.current.focus();
  }, []);

  // TODO 2
  useEffect(() => {
    console.log("Draft saved:", text);
  }, [text]);

  return (
    <div>
      <h2>Draft Editor</h2>

      <input
        ref={inputRef}
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Type your draft..."
      />

      <p>Character count: {text.length}</p>

       {/* TODO 4 */}
      <p>Render count: {renderCount.current}</p>
    </div>
  );
}

export default DraftEditor;

// The displayed renderCount does not update live because useRef does not cause
// the component to re-render when its current value changes. Even though
// renderCount.current is increasing in the background, React will only show
// the new value when the component renders again. Unlike useState, changing
// a ref does not automatically update the screen.