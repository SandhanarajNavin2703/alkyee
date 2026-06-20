import Home from "./Home";
import { fetchSlides } from "./service";

export const revalidate = 0; // Disable static cache to keep data dynamic

export default async function Page() {
  const slides = await fetchSlides();

  return (
    <main>
      <Home initialSlides={slides} />
    </main>
  );
}
