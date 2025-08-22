import {DhikrCounter} from "@/components/DhikrCounter";

const DhikrPage = () => {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          Dhikr Counter
        </h1>
        <p className="text-muted-foreground">
          Remember Allah with every tap and strengthen your spiritual connection
        </p>
      </div>
      
      <DhikrCounter />
    </div>
  );
};

export default DhikrPage;