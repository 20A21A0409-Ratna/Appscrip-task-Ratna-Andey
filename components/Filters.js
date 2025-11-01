export default function Filters({ categories = [] }) {
  return (
    <div className='filters'>
      <h2>Filters</h2>
      <div className='filter-group'>
        <label htmlFor='category'>Category</label>
        <select id='category' name='category'>
          <option value='all'>All</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className='filter-group'>
        <label>Price</label>
        <div className='price-inputs'>
          <input type='number' placeholder='Min' />
          <span>—</span>
          <input type='number' placeholder='Max' />
        </div>
      </div>
      <div className='filter-actions'>
        <button>Reset</button>
      </div>
    </div>
  )
}
