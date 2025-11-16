import { Html, Head, Main, NextScript } from "next/document";

export default function Document() {
  return (
    <Html lang="en">
      <Head>
        <meta 
          name="viewport" 
          content="width=device-width, initial-scale=1.05, minimum-scale=1.04, maximum-scale=2.0, user-scalable=yes"
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
