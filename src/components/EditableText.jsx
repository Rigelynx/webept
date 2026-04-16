import { useState, useRef, useEffect } from 'react';

export default function EditableText({
  tag: Tag = 'p',
  value,
  onChange,
  editMode,
  className = '',
  multiline = false,
}) {
  const [editing, setEditing] = useState(false);
  const [tempValue, setTempValue] = useState(value);
  const inputRef = useRef(null);

  useEffect(() => {
    setTempValue(value);
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const handleClick = () => {
    if (editMode) {
      setEditing(true);
    }
  };

  const handleSave = () => {
    setEditing(false);
    if (tempValue.trim() !== value) {
      onChange(tempValue.trim());
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !multiline) {
      handleSave();
    }
    if (e.key === 'Escape') {
      setTempValue(value);
      setEditing(false);
    }
  };

  if (editing) {
    return (
      <div className="editable-wrapper is-editing">
        {multiline ? (
          <textarea
            ref={inputRef}
            className="editable-textarea"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
            rows={3}
          />
        ) : (
          <input
            ref={inputRef}
            className="editable-input"
            type="text"
            value={tempValue}
            onChange={(e) => setTempValue(e.target.value)}
            onBlur={handleSave}
            onKeyDown={handleKeyDown}
          />
        )}
      </div>
    );
  }

  return (
    <div
      className={`editable-wrapper ${editMode ? 'can-edit' : ''}`}
      onClick={handleClick}
      title={editMode ? 'Haz clic para editar' : ''}
    >
      <Tag className={className}>{value}</Tag>
    </div>
  );
}
