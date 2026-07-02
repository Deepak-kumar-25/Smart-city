import { Authenticated, Unauthenticated, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { SignInForm } from "./SignInForm";
import { SignOutButton } from "./SignOutButton";
import { Toaster } from "sonner";
import { SmartCityDashboard } from "./components/SmartCityDashboard";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <Toaster />
      <Content />
    </div>
  );
}

function Content() {
  const loggedInUser = useQuery(api.auth.loggedInUser);

  if (loggedInUser === undefined) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-yellow-400"></div>
      </div>
    );
  }

  return (
    <>
      <Authenticated>
        <SmartCityDashboard />
      </Authenticated>
      <Unauthenticated>
        <div className="min-h-screen flex flex-col relative overflow-hidden">
          {/* Coimbatore Background Images */}
          <div className="absolute inset-0 z-0">
            <div className="grid grid-cols-3 h-full opacity-20">
              {/* Gandhipuram */}
              <div className="bg-gradient-to-b from-transparent to-black/60 relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1582510003544-4d00b7f74220?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center"></div>
                <div className="absolute bottom-4 left-4 text-white/80 text-sm font-medium">
                  Gandhipuram Central
                </div>
              </div>
              
              {/* Marudamalai Temple */}
              <div className="bg-gradient-to-b from-transparent to-black/60 relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1609920658906-8223bd289001?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center"></div>
                <div className="absolute bottom-4 left-4 text-white/80 text-sm font-medium">
                  Marudamalai Temple
                </div>
              </div>
              
              {/* Coimbatore Skyline */}
              <div className="bg-gradient-to-b from-transparent to-black/60 relative">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1570168007204-dfb528c6958f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80')] bg-cover bg-center"></div>
                <div className="absolute bottom-4 left-4 text-white/80 text-sm font-medium">
                  Smart City Skyline
                </div>
              </div>
            </div>
            
            {/* Overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-br from-blue-900/80 via-purple-900/80 to-indigo-900/80"></div>
          </div>

          <header className="sticky top-0 z-20 bg-black/30 backdrop-blur-sm h-16 flex justify-between items-center border-b border-yellow-400/30 shadow-sm px-4">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
                <span className="text-black font-bold text-sm">🏛️</span>
              </div>
              <h2 className="text-xl font-bold text-yellow-400">Coimbatore Smart City</h2>
            </div>
            <SignOutButton />
          </header>
          
          <main className="flex-1 flex items-center justify-center p-8 relative z-10">
            <div className="w-full max-w-md mx-auto">
              <div className="text-center mb-8">
                <h1 className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500 mb-4">
                  Smart City Control Center
                </h1>
                <p className="text-xl text-blue-200 mb-2">
                  Manchester of South India
                </p>
                <p className="text-lg text-blue-300">
                  Sign in to access the infrastructure management system
                </p>
                
                {/* Coimbatore Facts */}
                <div className="mt-6 grid grid-cols-2 gap-4 text-sm">
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-yellow-400/20">
                    <div className="text-yellow-400 font-semibold">35+ Lakh</div>
                    <div className="text-blue-200">Population</div>
                  </div>
                  <div className="bg-black/20 backdrop-blur-sm rounded-lg p-3 border border-yellow-400/20">
                    <div className="text-yellow-400 font-semibold">642 km²</div>
                    <div className="text-blue-200">Area</div>
                  </div>
                </div>
              </div>
              <SignInForm />
            </div>
          </main>
          
          {/* Floating City Stats */}
          <div className="absolute bottom-8 left-8 right-8 z-10">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-yellow-400/20 text-center">
                <div className="text-2xl font-bold text-green-400">150+</div>
                <div className="text-sm text-blue-200">Traffic Signals</div>
              </div>
              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-yellow-400/20 text-center">
                <div className="text-2xl font-bold text-blue-400">500+</div>
                <div className="text-sm text-blue-200">Water Pipelines</div>
              </div>
              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-yellow-400/20 text-center">
                <div className="text-2xl font-bold text-purple-400">1000+</div>
                <div className="text-sm text-blue-200">IoT Sensors</div>
              </div>
              <div className="bg-black/20 backdrop-blur-sm rounded-lg p-4 border border-yellow-400/20 text-center">
                <div className="text-2xl font-bold text-yellow-400">24/7</div>
                <div className="text-sm text-blue-200">Monitoring</div>
              </div>
            </div>
          </div>
        </div>
      </Unauthenticated>
    </>
  );
}
