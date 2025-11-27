import React, { useState } from 'react';

export default function Label({ text }) {
  const [value, setValue] = useState(text);

  return <>{value}</>;
}
