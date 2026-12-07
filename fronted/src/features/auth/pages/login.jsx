
function login() {
  return (
    <main className="auth-page">
      <form>
        <h1>Log in</h1>

        <div className="container-input">
          <label htmlFor="email">Email</label>
          <input
            type="email"
            id="email"
            placeholder="Enter email"
          />
        </div>

        <div className="password-input">
          <label htmlFor="password">Password</label>
          <input
            type="password"
            id="password"
            placeholder="Enter password"
          />
        </div>

        <button type="submit">Log in</button>
      </form>
    </main>
  );
}

export default login;
