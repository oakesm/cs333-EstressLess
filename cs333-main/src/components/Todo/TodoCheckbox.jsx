
/**
 * Renders a checkbox for a todo item.
 *
 * @param {Object} props - The component props.
 * @param {string} props.id - The unique identifier of the todo item.
 * @param {boolean} props.isCompleted - Indicates whether the todo item is completed or not.
 * @returns {JSX.Element} The rendered checkbox component.
 */
export function TodoCheckbox({ completed = false, onToggle }) {
  return ( // renders a checkbox for a todo. The checkbox is checked on toggle. 
    <input type="checkbox" checked={completed} onChange={onToggle} />
  )
}