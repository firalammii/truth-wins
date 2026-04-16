import Link from "next/link";

export default function Home() {
  return (
    <main className="flex flex-col items-center pt-50 h-screen">
      <h1 className="h1">comparison between Islam and Christianity</h1>
      <address className="text-2xl">
        <p>Author: Firomsa Bekele,</p>
        <p>
          Email:{" "}
          <Link href="emailto:firalammii@gmail.com">firalammii@gmail.com</Link>
        </p>
        <p>Addis Ababa, Ethiopia</p>
      </address>
    </main>
  );
}
