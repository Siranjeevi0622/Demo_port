import { Link } from "react-router-dom";
import Button from "../components/common/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center">
        <p className="font-display text-[8rem] font-black text-zinc-800 leading-none select-none">404</p>
        <h1 className="font-display text-2xl font-bold text-zinc-100 mt-2 mb-3">Page Not Found</h1>
        <p className="text-zinc-500 mb-8 max-w-xs mx-auto">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Button as={Link} to="/" variant="primary">
          Back to Home
        </Button>
      </div>
    </div>
  );
}
