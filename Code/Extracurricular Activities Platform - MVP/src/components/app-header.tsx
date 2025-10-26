import { ImageWithFallback } from "./figma/ImageWithFallback";

export function AppHeader() {
  return (
    <div className="bg-primary text-primary-foreground">
      <div className="px-4 py-3 max-w-lg mx-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-white rounded-lg p-1.5 flex items-center justify-center">
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1638023966383-786e9349bfc2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVbml2ZXJzaXR5JTIwb2YlMjBRdWVlbnNsYW5kJTIwbG9nb3xlbnwxfHx8fDE3NTc5ODkzMjl8MA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="University of Queensland Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <h1 className="text-lg font-medium text-white">Campus Connect</h1>
            <p className="text-sm text-purple-100">University of Queensland</p>
          </div>
        </div>
      </div>
    </div>
  );
}
