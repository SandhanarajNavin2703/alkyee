export interface ApiSlide {
  id: number;
  title: string;
  created_at: string;
  prompt: string;
  short_description: string;
  content: string;
  image_url: string;
}

export async function fetchSlides(): Promise<ApiSlide[]> {
  try {
    const res = await fetch("https://alkyetest-738240239910.us-central1.run.app/myapp/list/", {
      next: { revalidate: 0 },
    });
    if (res.ok) {
      const data = await res.json();
      return Array.isArray(data) ? data : [];
    } else {
      console.error("API request failed with status code:", res.status);
    }
  } catch (error) {
    console.error("Failed to fetch slides from API service:", error);
  }
  return [];
}
