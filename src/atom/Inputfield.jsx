function Inputfield({
  type = 'text',
  value,
  onChange,
  placeholder,
  onKeyDown,
  className,
}) {
  const inputClassName = ['input-field', className].filter(Boolean).join(' ');

  return (
    <input
      type={type}
      value={value}
      onChange={onChange}
      placeholder={placeholder}
      onKeyDown={onKeyDown}
      className={inputClassName}
    />
  );
}

export default Inputfield;