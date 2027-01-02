import Link from "next/link";
import type { JSX } from "react";
import PageFrame from "@components/layout/PageFrame";

export default function NotFound(): JSX.Element {
  return (
    <PageFrame current="">
      <h1 className="script">Nothing here</h1>
      <p>
        This page does not exist. <Link href="/">Go back to the pond</Link>.
      </p>
    </PageFrame>
  );
}
