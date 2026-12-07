function Register() {
  return (
    <main className="auth-page">
      <form>
        <h1>Register</h1>

        <div className="username-input">
          <label htmlFor="username">Username</label>
          <input type="text" id="username" placeholder="Enter username" />
        </div>

        <div className="email-input">
          <label htmlFor="email">Email</label>
          <input type="email" id="email" placeholder="Enter email" />
        </div>

        <div className="password-input">
          <label htmlFor="password">Password</label>
          <input type="password" id="password" placeholder="Enter password" />
        </div>

        <button type="submit">Submit</button>
      </form>
    </main>
  );
}

export default Register;
