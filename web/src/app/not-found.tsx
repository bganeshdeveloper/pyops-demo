import Link from "next/link";
export default function NotFound() {
  return <div className="wrap section text-center"><h1 className="text-4xl font-semibold">Page not found</h1><Link href="/" className="btn-primary mt-8">Back to home</Link></div>;
}
