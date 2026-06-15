import { useLocation } from "wouter";
import { ArrowLeft, MapPin } from "lucide-react";
import { useLocationStore } from "../stores/locationStore";
import { Link } from "wouter";

export function Location() {
  const [, setLocation] = useLocation();
  const { zone, area, setLocation: setStoreLocation } = useLocationStore();

  const handleSubmit = () => {
    setLocation("/");
  };

  return (
    <div className="min-h-screen flex flex-col p-6 bg-background">
      <Link href="/verify">
        <button className="w-10 h-10 flex items-center justify-center -ml-2 text-foreground mb-8">
          <ArrowLeft size={24} />
        </button>
      </Link>

      <div className="flex-1 max-w-md mx-auto w-full flex flex-col items-center">
        <div className="w-48 h-48 mb-8 text-muted">
          <svg viewBox="0 0 200 200" fill="currentColor">
            <path d="M100 20C66.863 20 40 46.863 40 80c0 45 60 100 60 100s60-55 60-100c0-33.137-26.863-60-60-60zm0 85c-13.807 0-25-11.193-25-25s11.193-25 25-25 25 11.193 25 25-11.193 25-25 25z" />
          </svg>
        </div>

        <h1 className="text-2xl font-bold text-foreground text-center mb-4">Select Your Location</h1>
        <p className="text-center text-muted-foreground mb-10 px-4">
          Switch on your location to stay in tune with what's happening in your area
        </p>

        <div className="w-full flex flex-col gap-6 mb-10">
          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-muted-foreground">Your Zone</label>
            <select 
              className="w-full border-b border-border bg-transparent py-3 focus:outline-none focus:border-primary text-foreground appearance-none"
              value={zone}
              onChange={(e) => setStoreLocation(e.target.value, area)}
            >
              <option value="Banoasree">Banoasree</option>
              <option value="Gulshan">Gulshan</option>
              <option value="Banani">Banani</option>
              <option value="Dhanmondi">Dhanmondi</option>
            </select>
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-semibold text-muted-foreground">Your Area</label>
            <select 
              className="w-full border-b border-border bg-transparent py-3 focus:outline-none focus:border-primary text-foreground appearance-none"
              value={area}
              onChange={(e) => setStoreLocation(zone, e.target.value)}
            >
              <option value="Dhaka">Dhaka</option>
              <option value="Chittagong">Chittagong</option>
              <option value="Sylhet">Sylhet</option>
            </select>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-4 rounded-2xl transition-colors mt-auto mb-8"
          data-testid="button-submit-location"
        >
          Submit
        </button>
      </div>
    </div>
  );
}
