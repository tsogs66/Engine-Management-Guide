import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="font-mono text-xs text-brass">404</p>
      <h1 className="mt-3 font-serif text-3xl text-foam">That page is not on the watch bill</h1>
      <p className="mt-3 text-mist">
        Return to the school house and pick a track or the inspection desk.
      </p>
      <div className="mt-8 flex justify-center">
        <Button href="/">Back to the course</Button>
      </div>
    </div>
  );
}
