import { useRouter } from 'next/router';

const SearchPage = () => {
  const router = useRouter();
  const { q, by } = router.query;

  return (
    <div>
      <h1>Search Results for:</h1>
      <p>Query: {q}</p>
      <p>Search By: {by}</p>
      {/* ... your search results logic here ... */}
    </div>
  );
};

export default SearchPage;