import { MetaFunction } from "@remix-run/node"

export const handle = { hydrate: false }

import styles from "~/styles/music.css"

export function links() {
  return [{ rel: "stylesheet", href: styles }]
}

export const meta: MetaFunction = () => {
  return { title: "music i listen to." };
}
export default function Music() {
  return (<>
    <header><h1>music i listen to</h1></header>
    <main>
      <Section title="hit me hard and soft. billie eilish" description="really good album. solid solid solid. 5/7." />
    </main>
  </>)
}

function Section({ title, description }: { title: string, description: string }) {
  return (
    <section id={title.toLowerCase().replace(/\s+/g, '-')}>
      <h2>{title}</h2>
      <p>{description}</p>
    </section>
  )
}
