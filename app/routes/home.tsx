import { Link } from "react-router";

export default function Home() {
  return (
    <div>
      <div className="hero bg-base-200  min-h-screen">
       <div className="hero-content text-center h-full">
    <div className="max-w-md space-y-14">
      <h1 className="text-5xl font-bold ">WELCOME</h1>
      <p className="text-2xl">Please</p>
     <Link to="/login" className="btn btn-info text-3xl">
        Login
      </Link>
    </div>
  </div>
</div>
      
    </div>
  );
}