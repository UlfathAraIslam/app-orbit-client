import useAuth from "../../../hooks/useAuth";

const MyProfile = () => {
  const { user } = useAuth();

  const handleSubscribe = () => {
    // Redirect or open modal for Stripe Payment
  };

  return (
    <div className="max-w-md mx-auto p-6 shadow-md rounded">
      <img src={user.photoURL} alt="User" className="w-24 rounded-full mx-auto mb-4" />
      <h2 className="text-center text-2xl font-bold">{user.displayName}</h2>
      <p className="text-center">{user.email}</p>
      
      {/* Conditionally render membership status */}
      {!user.subscribed ? (
        <button onClick={handleSubscribe} className="btn btn-primary mt-4">
          Subscribe - $10
        </button>
      ) : (
        <p className="text-green-600 mt-4 font-semibold">Status: Verified</p>
      )}
    </div>
  );
};

export default MyProfile;
