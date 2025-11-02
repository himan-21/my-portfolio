import Head from "next/head";
import Portfolio from "./Portfolio";

export default function Home() {
  return (
    <>
      <Head>
        <title>Himanshu Pal - Portfolio</title>
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Portfolio />
    </>
  );
}
