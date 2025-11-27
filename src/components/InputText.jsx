import React, { useState } from 'react';

export default function InputText({ placeholder }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState(false);

  function handleChange(e) {
    const newValue = e.target.value;
    setValue(newValue);
    setError(newValue.trim() === '');
  }

  return (
    <>
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={handleChange}
      />
      {error && <p>⚠️ O campo não pode ficar vazio.</p>}
    </>
  );
}
