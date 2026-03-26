import { IoSearchOutline, IoCloseCircle } from 'react-icons/io5';

const SearchBar = ({ value, onChange, placeholder = 'Search transactions...' }) => {
  return (
    <div className="search-bar">
      <IoSearchOutline className="search-bar-icon" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
      />
      {value && (
        <button
          onClick={() => onChange('')}
          style={{
            position: 'absolute',
            right: 12,
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'none',
            border: 'none',
            color: 'var(--text-tertiary)',
            cursor: 'pointer',
            fontSize: 16,
            display: 'flex',
          }}
        >
          <IoCloseCircle />
        </button>
      )}
    </div>
  );
};

export default SearchBar;
