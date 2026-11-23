
function login() {
  return (
    <main>
      <h1>LOG IN</h1>

      <form>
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
