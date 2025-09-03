import React from 'react';

const RestaurantCardSkeleton = () => (
  <div className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
    {/* Enhanced shimmer effect */}
    <div className="h-48 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer relative">
      <div className="absolute top-4 right-4 w-12 h-6 bg-gray-300 rounded-full"></div>
      <div className="absolute bottom-4 right-4 w-16 h-6 bg-gray-300 rounded-full"></div>
    </div>
    <div className="p-6">
      <div className="flex justify-between items-start mb-3">
        <div className="h-6 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-3/4"></div>
        <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-16"></div>
      </div>
      <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-2/3 mb-4"></div>
      <div className="flex justify-between items-center">
        <div className="flex space-x-4">
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-20"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-16"></div>
        </div>
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-24"></div>
      </div>
    </div>
  </div>
);

const ActivitySkeleton = () => (
  <div className="bg-white rounded-xl p-4 border border-gray-200 animate-pulse">
    <div className="flex items-start space-x-3">
      <div className="w-10 h-10 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-full"></div>
      <div className="flex-1 space-y-2">
        <div className="flex items-center space-x-2">
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-20"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-full w-12"></div>
        </div>
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-full"></div>
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-2/3"></div>
        <div className="flex space-x-4 pt-2">
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-8"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-8"></div>
        </div>
      </div>
    </div>
  </div>
);

const TrendingSkeleton = () => (
  <div className="flex space-x-4 overflow-hidden">
    {[...Array(4)].map((_, index) => (
      <div key={index} className="flex-shrink-0 w-64 animate-pulse">
        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="h-40 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer relative">
            <div className="absolute top-2 left-2 w-8 h-6 bg-gray-300 rounded-full"></div>
          </div>
          <div className="p-4 space-y-3">
            <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-3/4"></div>
            <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-1/2"></div>
            <div className="flex justify-between">
              <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-16"></div>
              <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-12"></div>
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

const StatsSkeleton = () => (
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
    {[...Array(4)].map((_, index) => (
      <div key={index} className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-6 animate-pulse">
        <div className="flex items-center justify-between mb-4">
          <div className="w-8 h-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-full"></div>
          <div className="w-4 h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-full"></div>
        </div>
        <div className="space-y-2">
          <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-2/3"></div>
          <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded w-1/2"></div>
        </div>
      </div>
    ))}
  </div>
);

const MenuItemSkeleton = () => (
  <div className="bg-white rounded-lg shadow-md p-6 animate-pulse">
    <div className="flex justify-between items-start mb-4">
      <div className="flex-1">
        <div className="h-5 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-3/4 mb-2"></div>
        <div className="h-4 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-full mb-3"></div>
        <div className="h-3 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-full w-20"></div>
      </div>
      <div className="ml-4">
        <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-16"></div>
      </div>
    </div>
    <div className="flex justify-between items-center">
      <div className="flex items-center space-x-3">
        <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-20"></div>
        <div className="h-8 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-24"></div>
      </div>
      <div className="h-9 bg-gradient-to-r from-gray-200 via-gray-100 to-gray-200 bg-[length:200%_100%] animate-shimmer rounded-lg w-28"></div>
    </div>
  </div>
);

const LoadingSkeleton = ({ type = 'restaurant', count = 4 }) => {
  const renderSkeletonByType = () => {
    switch (type) {
      case 'restaurant':
        return (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: count }, (_, index) => (
              <RestaurantCardSkeleton key={index} />
            ))}
          </div>
        );
      case 'activity':
        return (
          <div className="space-y-4">
            {Array.from({ length: count }, (_, index) => (
              <ActivitySkeleton key={index} />
            ))}
          </div>
        );
      case 'trending':
        return <TrendingSkeleton />;
      case 'stats':
        return <StatsSkeleton />;
      case 'menu':
        return (
          <div className="grid gap-6 grid-cols-1">
            {Array.from({ length: count }, (_, index) => (
              <MenuItemSkeleton key={index} />
            ))}
          </div>
        );
      default:
        return (
          <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {Array.from({ length: count }, (_, index) => (
              <RestaurantCardSkeleton key={index} />
            ))}
          </div>
        );
    }
  };

  return renderSkeletonByType();
};

export default LoadingSkeleton;