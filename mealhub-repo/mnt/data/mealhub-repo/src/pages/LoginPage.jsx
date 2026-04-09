import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function LoginPage() {
  const { currentUser, login, signup } = useAuth();
  const [mode, setMode] = useState('login');
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  if (currentUser) {
    return <Navigate to="/" replace />;
  }

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError('');
    setMessage('');

    const result =
      mode === 'login'
        ? login({ email: form.email, password: form.password })
        : signup(form);

    if (!result.ok) {
      setError(result.message);
      return;
    }

    setMessage(mode === 'login' ? 'Login successful.' : 'Account created successfully.');
  };

  return (
    <div className="row justify-content-center">
      <div className="col-lg-6">
        <div className="card border-0 shadow-sm rounded-4">
          <div className="card-body p-4 p-md-5">
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h1 className="h3 mb-0">Account Setup</h1>
              <div className="btn-group">
                <button
                  className={`btn btn-sm ${mode === 'login' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setMode('login')}
                  type="button"
                >
                  Login
                </button>
                <button
                  className={`btn btn-sm ${mode === 'signup' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setMode('signup')}
                  type="button"
                >
                  Sign Up
                </button>
              </div>
            </div>

            <p className="text-muted">
              Create a local account to save recipes and rate your favorites.
            </p>

            {error ? <div className="alert alert-danger">{error}</div> : null}
            {message ? <div className="alert alert-success">{message}</div> : null}

            <form className="row g-3" onSubmit={handleSubmit}>
              {mode === 'signup' ? (
                <div className="col-12">
                  <label className="form-label">Name</label>
                  <input
                    className="form-control"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                  />
                </div>
              ) : null}

              <div className="col-12">
                <label className="form-label">Email</label>
                <input
                  className="form-control"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12">
                <label className="form-label">Password</label>
                <input
                  className="form-control"
                  name="password"
                  type="password"
                  value={form.password}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="col-12 d-grid">
                <button className="btn btn-primary btn-lg" type="submit">
                  {mode === 'login' ? 'Login' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LoginPage;
