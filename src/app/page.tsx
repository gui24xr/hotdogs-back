import Link from "next/link";

export default function Home() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <Link className="text-blue-500 text-2xl" href="/orders"> Ver pedidos....</Link>
      <Link className="text-blue-500 text-2xl" href="/sseclient"> Ver SSE Client....</Link>
      </div>
  );
}
