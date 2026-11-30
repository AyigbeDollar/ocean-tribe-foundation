import React, { useState, useEffect } from 'react';
import Navigation from "@/components/Navigation";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { useToast } from "@/hooks/use-toast";
import { Calendar, MapPin, Users, Recycle, Plus, Clock, Edit3, Trash2 } from "lucide-react";
import { Link } from "react-router-dom";
import { NUNGUA_CLEANUP_DEC_2026 as FEATURED } from "@/lib/featuredEvents";
import { formatEventDate, whatsappLink } from "@/lib/site";

interface Event {
  id: string;
  title: string;
  description: string;
  location: string;
  event_date: string;
  participant_count: number;
  recycling_impact_kg: number;
  image_url: string | null;
  created_by: string;
  community_id: string | null;
  communities?: {
    name: string;
  };
}

interface UserEvent {
  event_id: string;
}

const Events = () => {
  const { user, isAdmin } = useAuth();
  const { toast } = useToast();
  const [events, setEvents] = useState<Event[]>([]);
  const [userEvents, setUserEvents] = useState<UserEvent[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(false);
  const [deleteConfirmOpen, setDeleteConfirmOpen] = useState(false);
  const [eventToDelete, setEventToDelete] = useState<string | null>(null);

  useEffect(() => {
    fetchEvents();
    if (user) {
      fetchUserEvents();
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const fetchEvents = async () => {
    setLoadError(false);
    // Retry a couple of times: a brief network drop or an expired sign-in token can fail the first request.
    for (let attempt = 0; attempt < 3; attempt++) {
      const { data, error } = await supabase
        .from('events')
        .select('id,title,description,location,event_date,participant_count,recycling_impact_kg,image_url,created_by,community_id')
        .order('event_date', { ascending: true });

      if (!error) {
        setEvents((data || []) as Event[]);
        setLoading(false);
        return;
      }
      console.error(`Error fetching events (attempt ${attempt + 1}):`, error);
      // A stale saved session makes every request fail; refresh it before retrying.
      if (attempt === 0) await supabase.auth.refreshSession().catch(() => undefined);
      await new Promise((r) => setTimeout(r, 800 * (attempt + 1)));
    }
    setLoadError(true);
    setLoading(false);
  };

  const fetchUserEvents = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('user_events')
        .select('event_id')
        .eq('user_id', user.id);

      if (error) throw error;
      setUserEvents(data || []);
    } catch (error) {
      console.error('Error fetching user events:', error);
    }
  };

  const isUserJoined = (eventId: string) => {
    return userEvents.some(ue => ue.event_id === eventId);
  };

  const handleJoinEvent = async (eventId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('user_events')
        .insert({ user_id: user.id, event_id: eventId });

      if (error) throw error;

      toast({
        title: "Success",
        description: "You've joined the event!",
      });
      
      fetchEvents();
      fetchUserEvents();
    } catch (error) {
      console.error('Error joining event:', error);
      toast({
        title: "Error",
        description: "Failed to join event",
        variant: "destructive",
      });
    }
  };

  const handleLeaveEvent = async (eventId: string) => {
    if (!user) return;

    try {
      const { error } = await supabase
        .from('user_events')
        .delete()
        .eq('user_id', user.id)
        .eq('event_id', eventId);

      if (error) throw error;

      toast({
        title: "Success",
        description: "You've left the event",
      });
      
      fetchEvents();
      fetchUserEvents();
    } catch (error) {
      console.error('Error leaving event:', error);
      toast({
        title: "Error",
        description: "Failed to leave event",
        variant: "destructive",
      });
    }
  };

  const confirmDeleteEvent = (eventId: string) => {
    setEventToDelete(eventId);
    setDeleteConfirmOpen(true);
  };

  const deleteEvent = async () => {
    if (!isAdmin || !eventToDelete) return;

    try {
      // First delete all user_events for this event
      const { error: userEventsError } = await supabase
        .from('user_events')
        .delete()
        .eq('event_id', eventToDelete);

      if (userEventsError) throw userEventsError;

      // Then delete the event
      const { error: eventError } = await supabase
        .from('events')
        .delete()
        .eq('id', eventToDelete);

      if (eventError) throw eventError;

      toast({
        title: "Success",
        description: "Event deleted successfully",
      });

      fetchEvents();
    } catch (error) {
      console.error('Error deleting event:', error);
      toast({
        title: "Error",
        description: "Failed to delete event",
        variant: "destructive",
      });
    } finally {
      setDeleteConfirmOpen(false);
      setEventToDelete(null);
    }
  };

  const startOfToday = new Date();
  startOfToday.setHours(0, 0, 0, 0);
  const isPastEvent = (date: string) => new Date(date) < startOfToday;
  const upcomingEvents = events.filter((e) => !isPastEvent(e.event_date));
  const pastEvents = events.filter((e) => isPastEvent(e.event_date)).reverse();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">Loading events...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap gap-4 justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              Beach Cleanup & Ocean Conservation Events
            </h1>
            <p className="text-lg text-gray-600">
              Join beach cleanups and conservation events in Teshie, Nungua and across Greater Accra
            </p>
          </div>
          {isAdmin && (
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <Link to="/events/create">
                <Plus className="h-4 w-4 mr-2" />
                Create Event
              </Link>
            </Button>
          )}
        </div>

        {new Date(FEATURED.dateISO + "T23:59:59") >= startOfToday && (
          <Link
            to={FEATURED.path}
            className="mb-10 grid md:grid-cols-[2fr_3fr] overflow-hidden rounded-2xl border border-blue-100 bg-white shadow-sm hover:shadow-lg transition-shadow"
          >
            <img src={FEATURED.image} alt={FEATURED.imageAlt} className="h-full w-full object-cover aspect-video md:aspect-auto" />
            <div className="p-6 md:p-8">
              <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">Featured cleanup</p>
              <h2 className="mt-2 text-2xl md:text-3xl font-bold text-gray-900">{FEATURED.title}</h2>
              <p className="mt-3 flex items-center text-gray-700"><Calendar className="mr-2 h-4 w-4" />{FEATURED.dateLabel}{FEATURED.time ? `, ${FEATURED.time}` : ""}</p>
              <p className="mt-1 flex items-center text-gray-700"><MapPin className="mr-2 h-4 w-4" />{FEATURED.place}</p>
              <p className="mt-4 text-gray-600">With the {FEATURED.organisers}. Register to volunteer and see what to bring.</p>
              <span className="mt-5 inline-block font-semibold text-blue-700 underline">Event details and registration</span>
            </div>
          </Link>
        )}

        {loadError && (
          <div role="alert" className="mb-10 rounded-2xl border border-amber-200 bg-amber-50 p-6 text-amber-900 flex flex-wrap items-center gap-4 justify-between">
            <p>We couldn't load the list of cleanups. Check your internet connection and try again.</p>
            <Button variant="outline" onClick={() => { setLoading(true); fetchEvents(); }}>Try again</Button>
          </div>
        )}

        {[
          { key: "upcoming", label: "Upcoming events", list: upcomingEvents },
          // Past events are hidden from the public; admins still see them so they can edit or delete them.
          ...(isAdmin ? [{ key: "past", label: "Past events (only visible to admins)", list: pastEvents }] : []),
        ].map((group) => group.list.length > 0 && (
        <section key={group.key} className="mb-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-5">{group.label}</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {group.list.map((event) => (
            <Card key={event.id} className="hover:shadow-lg transition-shadow overflow-hidden">
              {event.image_url && (
                <div className="aspect-video w-full overflow-hidden">
                  <img 
                    src={event.image_url} 
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                </div>
              )}
              <CardHeader>
                <div className="flex justify-between items-start">
                  <CardTitle className="text-xl">{event.title}</CardTitle>
                  <div className="flex gap-2">
                    {isUserJoined(event.id) && (
                      <Badge variant="secondary">Joined</Badge>
                    )}
                    {isAdmin && event.created_by === user?.id && (
                      <Badge variant="outline" className="text-xs">Created by you</Badge>
                    )}
                  </div>
                </div>
                {event.communities && (
                  <Badge variant="outline" className="w-fit mb-2">
                    {event.communities.name}
                  </Badge>
                )}
                <CardDescription className="line-clamp-2">
                  {event.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-gray-600">
                    <Calendar className="mr-2 h-4 w-4" />
                    {formatEventDate(event.event_date)}
                  </div>
                  {event.location && (
                    <div className="flex items-center text-sm text-gray-600">
                      <MapPin className="mr-2 h-4 w-4" />
                      {event.location}
                    </div>
                  )}
                  {(event.participant_count ?? 0) > 0 && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Users className="mr-2 h-4 w-4" />
                      {event.participant_count} {event.participant_count === 1 ? "participant" : "participants"}
                    </div>
                  )}
                  {event.recycling_impact_kg > 0 && (
                    <div className="flex items-center text-sm text-gray-600">
                      <Recycle className="mr-2 h-4 w-4" />
                      {event.recycling_impact_kg}kg plastic prevented
                    </div>
                  )}
                </div>
                
                {user && !isPastEvent(event.event_date) && (
                  <div className="pt-4 space-y-2">
                    {isUserJoined(event.id) ? (
                      <Button 
                        variant="outline" 
                        onClick={() => handleLeaveEvent(event.id)}
                        className="w-full"
                      >
                        Leave Event
                      </Button>
                    ) : (
                      <Button 
                        onClick={() => handleJoinEvent(event.id)}
                        className="w-full bg-blue-600 hover:bg-blue-700"
                      >
                        Join Event
                      </Button>
                    )}
                  </div>
                )}

                {/* Admin Actions */}
                {isAdmin && (
                  <div className="pt-4 border-t border-gray-200">
                    <div className="flex gap-2">
                      <Button 
                        asChild 
                        variant="outline" 
                        size="sm"
                        className="flex-1"
                      >
                        <Link to={`/events/edit/${event.id}`}>
                          <Edit3 className="h-4 w-4 mr-2" />
                          Edit
                        </Link>
                      </Button>
                      <Button 
                        variant="destructive" 
                        size="sm"
                        onClick={() => confirmDeleteEvent(event.id)}
                        className="flex-1"
                      >
                        <Trash2 className="h-4 w-4 mr-2" />
                        Delete
                      </Button>
                    </div>
                  </div>
                )}
                
                {!user && !isPastEvent(event.event_date) && (
                  <div className="pt-4">
                    <Button asChild className="w-full bg-blue-600 hover:bg-blue-700">
                      <a
                        href={whatsappLink(`Hi Ocean Tribe, I'd like to join "${event.title}" on ${formatEventDate(event.event_date, false)}.`)}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Join via WhatsApp
                      </a>
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
        </section>
        ))}

        {!loadError && upcomingEvents.length === 0 && new Date(FEATURED.dateISO + "T23:59:59") < startOfToday && (
          <div className="text-center py-12">
            <Clock className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <h3 className="text-lg font-medium text-gray-900 mb-2">No cleanups scheduled right now</h3>
            <p className="text-gray-600 mb-4">
              New dates are announced here first. Message us on WhatsApp and we'll tell you as soon as the next date
              is set, or <Link to="/contact" className="text-blue-700 underline">contact us</Link> to organise a cleanup with your group.
            </p>
            <Button asChild className="bg-blue-600 hover:bg-blue-700">
              <a href={whatsappLink("Hi Ocean Tribe, please let me know when the next beach cleanup is.")} target="_blank" rel="noopener noreferrer">
                Get cleanup updates
              </a>
            </Button>
          </div>
        )}
      </div>

      {/* Delete Confirmation Dialog */}
      <Dialog open={deleteConfirmOpen} onOpenChange={setDeleteConfirmOpen}>
        <DialogContent className="sm:max-w-[425px]">
          <DialogHeader>
            <DialogTitle>Delete Event</DialogTitle>
            <DialogDescription>
              Are you sure you want to delete this event? This action cannot be undone and will remove all participant registrations.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-2 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => setDeleteConfirmOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button 
              type="button" 
              onClick={deleteEvent}
              variant="destructive"
              className="flex-1"
            >
              Delete Event
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Events;