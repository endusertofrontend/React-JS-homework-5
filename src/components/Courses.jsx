import  './Courses.css'

import { useState } from 'react';

export function Courses({ id, name, onComplete, onDelete }) {
  const [isChecked, setIsChecked] = useState(false);

  return (
    <div className="course-row">
      <input
        type="checkbox"
        id={id}
        checked={isChecked}
        onChange={(e) => setIsChecked(e.target.checked)}
      />

      <label htmlFor={id}>{name}</label>

      <button className="delete-btn" type="button" onClick={() => onDelete(id)}>
        DELETE
      </button>

      {isChecked && (
        <button type="button" className="complete-btn" onClick={() => onComplete(id)}>
          COMPLETE
        </button>
      )}
    </div>
  );
}