import { Search } from 'lucide-react';
import SearchFormReset from './searchformreset';

const SearchForm = ({query}:{query?: string}) =>{
    


    
    return(
       <section className="w-full max-w-2xl mx-auto p-6">
  <form
    action="/"
    className="flex flex-col gap-4 rounded-3xl bg-glass  shadow-lg p-6"
  >

    <div className="relative flex items-center">
      <input
        name="query"
        defaultValue={query}
        placeholder="Search..."
        className="w-full rounded-xl border border-gray-300 bg-gray-50 px-4 py-3 pr-12 text-gray-800 focus:border-blue-500 focus:ring-2 focus:ring-blue-400 outline-none transition"
      />
      {query && (
          <SearchFormReset />)}
          <button type='submit' className='absolute right-4 top-1/2 transform -translate-y-1/2'>
           <Search />
          </button>
    </div>
  </form>
</section>

    );
}

export default SearchForm;