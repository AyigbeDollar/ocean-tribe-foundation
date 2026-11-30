import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";

export type PublicEvent = {
  id: string;
  title: string;
  event_date: string;
  location: string | null;
  recycling_impact_kg: number | null;
};

export type GalleryPhoto = {
  id: string;
  title: string;
  description: string | null;
  image_url: string;
};

const FIVE_MIN = 5 * 60 * 1000;

/** Public event list, fetched once and shared by every component that needs it. */
export const useEvents = () =>
  useQuery({
    queryKey: ["public-events"],
    staleTime: FIVE_MIN,
    queryFn: async (): Promise<PublicEvent[]> => {
      const { data, error } = await supabase
        .from("events")
        .select("id,title,event_date,location,recycling_impact_kg")
        .order("event_date", { ascending: true });
      if (error) throw error;
      return data ?? [];
    },
  });

/** Gallery photos, fetched once and shared (home page carousels and the Gallery page). */
export const useGallery = () =>
  useQuery({
    queryKey: ["gallery"],
    staleTime: FIVE_MIN,
    queryFn: async (): Promise<GalleryPhoto[]> => {
      const { data, error } = await supabase
        .from("gallery")
        .select("id,title,description,image_url")
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });
