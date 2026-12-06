function Inputfield({
  type = 'text',
  value,
  onChange,
  placeholder,
  onKeyDown,
  className,
  disabled,
  title,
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
      disabled={disabled}
      title={title}
    />
  );
}

export default Inputfield;