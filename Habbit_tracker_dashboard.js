
import React, { useState } from "react";

function HabitTracker() {
  const [habits, setHabits] = useState([
    { id: 1, name: "Reading", completed: false },
    { id: 2, name: "Coding", completed: false },
    { id: 3, name: "Exercise", completed: false }
  ]);

  const toggleHabit = (id) => {
    setHabits(prev =>
      prev.map(habit =>
        habit.id === id
          ? { ...habit, completed: !habit.completed }
          : habit
      )
    );
  };

  const completed = habits.filter(h => h.completed).length;

  return (
    <div>
      <h2>Daily Habit Tracker</h2>
      <h3>Progress: {completed}/{habits.length}</h3>

      {habits.map(habit => (
        <div key={habit.id}>
          <label>
            <input
              type="checkbox"
              checked={habit.completed}
              onChange={() => toggleHabit(habit.id)}
            />
            {habit.name}
          </label>
        </div>
      ))}

      <p>{Math.round(completed / habits.length * 100) || 0}% Completed</p>
    </div>
  );
}

export default HabitTracker;
