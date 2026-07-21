import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 gap-3 items-center justify-center bg-zinc-950 font-sans text-white">
      <span className="text-2xl font-bold">NEXTJS</span>
      <Link href="/signup">Signup</Link>
    </div>
  )
}
