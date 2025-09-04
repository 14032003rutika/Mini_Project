import { useRouter } from 'next/router';

const UserPage = () => {
  const router = useRouter();
  const { userId } = router.query;  // This gets the userId from the URL

  return (
    <div>
      <h1>User Page for {userId}</h1>
      {/* Your content here */}
    </div>
  );
};

export default UserPage;
