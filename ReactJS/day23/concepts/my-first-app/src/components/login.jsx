function logn() {
    const {isLoggedIn, setIsLoggedIn} = useState(false);

  return (
    <div>
        <h2>Login Component</h2>
        {isLoggedIn ?  <h2>Welcome User!</h2> : <h2>Please Log In</h2> }

        <button onClick={() => setIsLoggedIn(!isLoggedIn)}>Toggle</button>
    </div>
  ) 
}