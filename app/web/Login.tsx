import { Link } from "react-router";

const Login = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body p-8">

          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold">
              Login to your account
            </h1>
          </div>

          <form className="space-y-4">

            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Email
                </span>
              </label>

              <input
                type="email"
                placeholder="Enter your email"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <div className="flex justify-between items-center">
                <label className="label">
                  <span className="label-text font-medium">
                    Password
                  </span>
                </label>

                <Link
                  to="/forgot-password"
                  className="text-sm link link-primary"
                >
                  Forgot password?
                </Link>
              </div>

              <input
                type="password"
                placeholder="Enter your password"
                className="input input-bordered w-full"
              />
            </div>

            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                className="checkbox checkbox-primary checkbox-sm"
              />

              <span className="text-sm">
                Remember me
              </span>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full mt-4"
            >
              Login
            </button>
          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Don't have an account?{" "}
            <Link
              to="/register"
              className="link link-primary font-semibold"
            >
              Create an account
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Login;