import React, { useState } from 'react';

// Shows and hides a text with the useState hook.
function Toggle() {
  const [visible, setVisible] = useState(false);

  return (
    <section>
      <h2>Toggle (functional component)</h2>
      <button onClick={() => setVisible(!visible)}>
        {visible ? 'Hide text' : 'Show text'}
      </button>
      {visible && <p className="toggle-text">React only renders this text when visible is true.</p>}
    </section>
  );
}

export default Toggle;
