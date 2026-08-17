import { Link } from "react-router";

const Register = () => {
  return (
    <div className="min-h-screen bg-base-200 flex items-center justify-center px-4 py-8">
      <div className="card w-full max-w-md bg-base-100 shadow-2xl">
        <div className="card-body p-8">
          <div className="text-center mb-6">
            <h1 className="text-3xl font-bold">
              Register your Account
            </h1>

          </div>

          <form className="space-y-4">

            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Name
                </span>
              </label>

              <input
                type="text"
                placeholder="Enter your name"
                className="input input-bordered w-full"
              />
            </div>

            <div>
              <label className="label">
                <span className="label-text font-medium">
                  Username
                </span>
              </label>

              <input
                type="text"
                placeholder="Enter your username"
                className="input input-bordered w-full"
              />
            </div>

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
              <label className="label">
                <span className="label-text font-medium">
                  Password
                </span>
              </label>

              <input
                type="password"
                placeholder="Create a password"
                className="input input-bordered w-full"
              />
            </div>

            <button
              type="submit"
              className="btn btn-primary w-full mt-4"
            >
              Create Account
            </button>
          </form>

          <div className="divider">OR</div>

          <p className="text-center text-sm">
            Already have an account?{" "}
            <Link
              to="/login"
              className="link link-primary font-semibold"
            >
              Login
            </Link>
          </p>

        </div>
      </div>
    </div>
  );
};

export default Register;