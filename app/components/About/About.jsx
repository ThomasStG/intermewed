import Link from "next/link";

export default function About() {
  return (
    <div className="w-[80%]">
      <p id="general">
        Intermewed is a casual live action roleplaying group based in New
        Hampshire. We meet every other week on weekends for one to two hours
        with primarily a fantasy setting. Depending on the current active
        members we shift priority between combat, with boffer weapons, and
        roleplaying. We aim to keep things fun, safe, and wholesome while
        leaving room for creativity and improvisation.
      </p>
      <br />
      <p>
        Read{" "}
        <Link className="text-blue-50" href="/rules">
          our rules and expectations
        </Link>{" "}
        for more information.
      </p>
      <br />
      <p>To contact us send an email to intermewed@gmail.com</p>
    </div>
  );
}
