import React, { useState } from 'react';

export default function Button({ value }) {
  const [text, setText] = useState(value);

  function handleClick() {
    setText('Você clicou!');
  }

  return <button onClick={handleClick}>{text}</button>;
}
