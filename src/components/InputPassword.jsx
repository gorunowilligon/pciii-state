import React, { useState } from 'react';

export default function InputPassword({ placeholder }) {
  const [password, setPassword] = useState('');

  function handleChange(e) {
    const newPassword = e.target.value;
    setPassword(newPassword);
  }

  return (
    <>
      <input
        type="password"
        placeholder={placeholder}
        value={password}
        onChange={handleChange}
      />
      {password !== '' && <p>Senha digitada: {password}</p>}
    </>
  );
}
