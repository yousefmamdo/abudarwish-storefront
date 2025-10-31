export default function SkeletonCard(){
  return (
    <div className="card overflow-hidden p-4">
      <div className="skel h-40 w-full mb-3"></div>
      <div className="skel h-4 w-3/4 mb-2"></div>
      <div className="skel h-3 w-1/2 mb-4"></div>
      <div className="flex justify-between">
        <div className="skel h-6 w-20"></div>
        <div className="skel h-8 w-24"></div>
      </div>
    </div>
  );
}
